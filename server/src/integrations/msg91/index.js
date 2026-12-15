import axios from 'axios'
import { requireEnv } from '../../config/env.js'

const BASE_URL = 'https://control.msg91.com/api/v5/otp'

// mobile: country code + number, digits only, e.g. 919876543210
export async function sendOtp(mobile) {
  const { MSG91_AUTH_KEY, MSG91_OTP_TEMPLATE_ID } = requireEnv('MSG91_AUTH_KEY', 'MSG91_OTP_TEMPLATE_ID')
  const { data } = await axios.post(BASE_URL, null, {
    params: { mobile, template_id: MSG91_OTP_TEMPLATE_ID },
    headers: { authkey: MSG91_AUTH_KEY },
  })
  return data
}

export async function verifyOtp(mobile, otp) {
  const { MSG91_AUTH_KEY } = requireEnv('MSG91_AUTH_KEY')
  const { data } = await axios.get(`${BASE_URL}/verify`, {
    params: { mobile, otp },
    headers: { authkey: MSG91_AUTH_KEY },
  })
  return data?.type === 'success'
}
