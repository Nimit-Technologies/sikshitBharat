import { app } from './app.js'
import { env } from './config/env.js'
import { prisma } from './prisma/client.js'

const server = app.listen(env.PORT, (err) => {
  if (err) throw err // e.g. the port is already in use
  console.log(`API listening on http://localhost:${env.PORT}`)
})

// Stop taking new requests, let in-flight ones finish, then close the database pool.
function shutdown() {
  server.close(async () => {
    await prisma.$disconnect()
    process.exit(0)
  })
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
