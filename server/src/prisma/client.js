import { PrismaPg } from '@prisma/adapter-pg'
import prismaPkg from './generated/index.js'
import { env } from '../config/env.js'

const { PrismaClient } = prismaPkg

const adapter = new PrismaPg({ connectionString: env.DATABASE_URL })

export const prisma = new PrismaClient({ adapter })
