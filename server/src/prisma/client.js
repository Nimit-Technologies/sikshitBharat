import { PrismaPg } from '@prisma/adapter-pg'
import prismaPkg from './generated/index.js'
import { env } from '../config/env.js'

const { PrismaClient } = prismaPkg

const adapter = new PrismaPg({ connectionString: env.DATABASE_URL })

export const prisma = new PrismaClient({ adapter })

// Prisma's defaults (2 s to get a connection, 5 s to finish) are tight for a remote database.
export const inTransaction = (work) => prisma.$transaction(work, { maxWait: 10_000, timeout: 15_000 })
