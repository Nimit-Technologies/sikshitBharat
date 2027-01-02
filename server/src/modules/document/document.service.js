import { createHash, randomUUID } from 'node:crypto'
import { todayInIndia } from '../../lib/date.js'
import { deleteObject, getDownloadUrl, putObject } from '../../integrations/r2/index.js'
import { HttpError } from '../../middleware/error.js'
import { inTransaction, prisma } from '../../prisma/client.js'
import { applicationRepository } from '../application/application.repository.js'
import { getIncomeProofIssue } from '../application/application.rules.js'
import { eligibilityService } from '../eligibility/eligibility.service.js'
import { detectFileType, FILE_TYPES, getUploadBlocker, UPLOADS } from './document.rules.js'

const BUCKET = 'private'

// What the student sees: no file key or hash.
const publicFields = { omit: { fileKey: true, sha256: true, uploadedById: true } }

async function getEditable(user, type) {
  const application = await applicationRepository.getCurrent(user.id)
  const blocker = getUploadBlocker(application, type)
  if (blocker) throw new HttpError(409, blocker)
  return application
}

// A file nobody points at any more is only wasted space, so a failure is logged and not thrown.
const removeFile = (key) =>
  deleteObject(BUCKET, key).catch((err) => console.error(`Could not delete ${key}:`, err.message))

export const documentService = {
  // The file passes through the server, so its type, size and hash are known before it is stored.
  async upload(user, type, file) {
    const application = await getEditable(user, type)
    const { single, types = Object.keys(FILE_TYPES) } = UPLOADS[type]

    const contentType = Buffer.isBuffer(file) ? detectFileType(file) : undefined
    if (!types.includes(contentType)) throw new HttpError(415, 'This type of file is not accepted')

    const applicationId = application.id
    const fileKey = `applications/${applicationId}/${type}-${randomUUID()}.${FILE_TYPES[contentType].extension}`
    const data = {
      fileKey,
      sha256: createHash('sha256').update(file).digest('hex'),
      uploadedById: user.id,
      status: 'PENDING',
      source: 'UPLOAD',
    }

    await putObject(BUCKET, fileKey, file, contentType)
    try {
      const { document, oldKey } = await inTransaction(async (tx) => {
        await applicationRepository.lock(tx, application)
        const previous = single && (await tx.document.findFirst({ where: { applicationId, type } }))
        const duplicate = await tx.document.findFirst({
          where: { applicationId, sha256: data.sha256, ...(previous && { id: { not: previous.id } }) },
        })
        if (duplicate) throw new HttpError(409, 'You already uploaded this file', { type: duplicate.type })

        // Replacing keeps the id and the details, such as the certificate number.
        const document = previous
          ? await tx.document.update({ where: { id: previous.id }, data, ...publicFields })
          : await tx.document.create({ data: { ...data, applicationId, type }, ...publicFields })
        return { document, oldKey: previous?.fileKey }
      })
      if (oldKey) await removeFile(oldKey)
      return document
    } catch (err) {
      await removeFile(fileKey)
      throw err
    }
  },

  async saveDetails(user, type, details) {
    const application = await getEditable(user, type)
    const document = application.documents.find((d) => d.type === type)
    if (!document) throw new HttpError(404, 'Upload the document first')

    if (type === 'INCOME_PROOF') {
      const { targetExam, incomeBand, createdAt } = application
      const rules = await eligibilityService.getRules(targetExam, createdAt)
      const issue = getIncomeProofIssue(details, incomeBand, rules, todayInIndia())
      if (issue) throw new HttpError(422, issue)
    }

    const { aadhaarLast4, ...data } = details
    return inTransaction(async (tx) => {
      await applicationRepository.lock(tx, application)
      if (aadhaarLast4) {
        await tx.studentProfile.update({ where: { id: application.studentId }, data: { aadhaarLast4 } })
      }
      return tx.document.update({ where: { id: document.id }, data, ...publicFields })
    })
  },

  // A link to the file that works for a few minutes.
  async getUrl(user, id) {
    const document = await prisma.document.findFirst({
      where: { id, application: { student: { userId: user.id } } },
      select: { fileKey: true },
    })
    if (!document) throw new HttpError(404, 'Document not found')
    return getDownloadUrl(BUCKET, document.fileKey)
  },
}
