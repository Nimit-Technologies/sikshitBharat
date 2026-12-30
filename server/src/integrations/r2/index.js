import axios from 'axios'
import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { requireEnv } from '../../config/env.js'
import { DOWNLOAD_URL_TTL, UPLOAD_URL_TTL } from '../../config/constants.js'

let client = null

function r2() {
  if (!client) {
    const k = requireEnv('R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY')
    client = new S3Client({
      region: 'auto',
      endpoint: `https://${k.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: { accessKeyId: k.R2_ACCESS_KEY_ID, secretAccessKey: k.R2_SECRET_ACCESS_KEY },
    })
  }
  return client
}

// bucket: 'public' | 'private'. Sensitive documents (Aadhaar, PAN,
// certificates) go to the private bucket.
function bucketName(bucket) {
  return bucket === 'private'
    ? requireEnv('R2_BUCKET_PRIVATE').R2_BUCKET_PRIVATE
    : requireEnv('R2_BUCKET_PUBLIC').R2_BUCKET_PUBLIC
}

export function getUploadUrl(bucket, key, contentType) {
  const cmd = new PutObjectCommand({ Bucket: bucketName(bucket), Key: key, ContentType: contentType })
  return getSignedUrl(r2(), cmd, { expiresIn: UPLOAD_URL_TTL })
}

export function putObject(bucket, key, body, contentType) {
  return r2().send(
    new PutObjectCommand({ Bucket: bucketName(bucket), Key: key, Body: body, ContentType: contentType }),
  )
}

export function deleteObject(bucket, key) {
  return r2().send(new DeleteObjectCommand({ Bucket: bucketName(bucket), Key: key }))
}

export function getDownloadUrl(bucket, key) {
  const cmd = new GetObjectCommand({ Bucket: bucketName(bucket), Key: key })
  return getSignedUrl(r2(), cmd, { expiresIn: DOWNLOAD_URL_TTL })
}

// Cloudflare Images: one-time URL the browser can upload an image to directly.
// Returns { id, uploadURL }.
export async function createImageUploadUrl(metadata = {}) {
  const { R2_ACCOUNT_ID, CF_IMAGES_API_TOKEN } = requireEnv('R2_ACCOUNT_ID', 'CF_IMAGES_API_TOKEN')
  const form = new FormData()
  form.append('metadata', JSON.stringify(metadata))
  const { data } = await axios.post(
    `https://api.cloudflare.com/client/v4/accounts/${R2_ACCOUNT_ID}/images/v2/direct_upload`,
    form,
    { headers: { Authorization: `Bearer ${CF_IMAGES_API_TOKEN}` } },
  )
  return data.result
}
