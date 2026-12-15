import axios from 'axios'
import { env, requireEnv } from '../../config/env.js'

let client = null

// Axios instance for Setu's DigiLocker API, with auth headers set.
export function setu() {
  if (!client) {
    const keys = requireEnv('SETU_CLIENT_ID', 'SETU_CLIENT_SECRET', 'SETU_PRODUCT_INSTANCE_ID')
    client = axios.create({
      baseURL: env.SETU_BASE_URL,
      headers: {
        'x-client-id': keys.SETU_CLIENT_ID,
        'x-client-secret': keys.SETU_CLIENT_SECRET,
        'x-product-instance-id': keys.SETU_PRODUCT_INSTANCE_ID,
      },
    })
  }
  return client
}
