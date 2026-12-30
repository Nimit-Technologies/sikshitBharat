import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { env } from './config/env.js'
import { API_PREFIX } from './config/constants.js'
import { clerk } from './middleware/auth.js'
import { errorHandler, notFound } from './middleware/error.js'
import { authWebhookRouter } from './modules/auth/auth.routes.js'
import { donorRouter } from './modules/donor/donor.routes.js'
import { studentRouter } from './modules/student/student.routes.js'
import { eligibilityRouter } from './modules/eligibility/eligibility.routes.js'
import { donationRouter } from './modules/donation/donation.routes.js'
import { verificationRouter } from './modules/verification/verification.routes.js'
import { payoutRouter } from './modules/payout/payout.routes.js'
import { applicationRouter } from './modules/application/application.routes.js'
import { documentRouter } from './modules/document/document.routes.js'
import { progressRouter } from './modules/progress/progress.routes.js'
import { fundingRouter } from './modules/funding/funding.routes.js'
import { instituteRouter } from './modules/institute/institute.routes.js'

export const app = express()

// Behind nginx (or another proxy) in Docker: trust X-Forwarded-* from one hop.
app.set('trust proxy', 1)

app.use(helmet())
app.use(cors({ origin: env.CLIENT_URL, credentials: true }))
app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'))

// Webhooks need the raw body, so they are mounted before express.json().
app.use(`${API_PREFIX}/webhooks`, authWebhookRouter)

app.use(express.json({ limit: '1mb' }))
app.use(clerk)

app.get(`${API_PREFIX}/health`, (_req, res) => {
  res.json({ ok: true })
})

app.use(`${API_PREFIX}/eligibility`, eligibilityRouter)
app.use(`${API_PREFIX}/donors`, donorRouter)
app.use(`${API_PREFIX}/students`, studentRouter)
app.use(`${API_PREFIX}/donations`, donationRouter)
app.use(`${API_PREFIX}/verification`, verificationRouter)
app.use(`${API_PREFIX}/payouts`, payoutRouter)
app.use(`${API_PREFIX}/institutes`, instituteRouter)
app.use(`${API_PREFIX}/applications`, applicationRouter)
app.use(`${API_PREFIX}/documents`, documentRouter)
app.use(`${API_PREFIX}/progress`, progressRouter)
app.use(`${API_PREFIX}/funding`, fundingRouter)

app.use(notFound)
app.use(errorHandler)
