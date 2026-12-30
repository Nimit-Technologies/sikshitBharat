import 'dotenv/config'
import { defineConfig, env } from 'prisma/config'

export default defineConfig({
  // A folder: every .prisma file in it is part of the schema.
  schema: 'src/prisma/schema',
  migrations: { path: 'src/prisma/migrations' },
  datasource: { url: env('DATABASE_URL') },
})
