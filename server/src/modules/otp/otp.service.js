import { OTP_LOCK_MINUTES, OTP_MAX_ATTEMPTS, OTP_RESEND_SECONDS } from '../../config/constants.js'
import { sendOtp, verifyOtp } from '../../integrations/msg91/index.js'
import { HttpError } from '../../middleware/error.js'
import { prisma } from '../../prisma/client.js'

// MSG91 wants the country code without the plus sign.
const toMsg91 = (mobile) => `91${mobile}`

const secondsFromNow = (seconds) => new Date(Date.now() + seconds * 1000)
const notLocked = () => ({ OR: [{ lockedUntil: null }, { lockedUntil: { lte: new Date() } }] })

const LOCKED = `Too many wrong codes. Try again in ${OTP_LOCK_MINUTES} minutes.`

// One-time codes for any mobile number: the student's own and the guardian's.
// Each limit is checked and counted in one statement, so parallel requests cannot get around it.
export const otpService = {
  async send(mobile) {
    await prisma.otpThrottle.upsert({ where: { mobile }, create: { mobile }, update: {} })
    const { count } = await prisma.otpThrottle.updateMany({
      where: {
        mobile,
        AND: [
          notLocked(),
          { OR: [{ lastSentAt: null }, { lastSentAt: { lte: secondsFromNow(-OTP_RESEND_SECONDS) } }] },
        ],
      },
      data: { lastSentAt: new Date() },
    })
    if (count === 0) throw new HttpError(429, 'Wait before asking for another code')
    await sendOtp(toMsg91(mobile))
  },

  // Throws unless the code is right.
  async verify(mobile, otp) {
    const [throttle] = await prisma.otpThrottle.updateManyAndReturn({
      where: { mobile, lastSentAt: { not: null }, ...notLocked() },
      data: { attempts: { increment: 1 } },
    })
    if (!throttle) {
      const isKnown = await prisma.otpThrottle.count({ where: { mobile, lastSentAt: { not: null } } })
      throw isKnown ? new HttpError(429, LOCKED) : new HttpError(400, 'Ask for a code first')
    }

    // Lock before checking the last attempt, so a crash in between cannot leave it open.
    if (throttle.attempts >= OTP_MAX_ATTEMPTS) {
      await prisma.otpThrottle.update({
        where: { mobile },
        data: { attempts: 0, lockedUntil: secondsFromNow(OTP_LOCK_MINUTES * 60) },
      })
    }
    if (throttle.attempts > OTP_MAX_ATTEMPTS) throw new HttpError(429, LOCKED)

    if (!(await verifyOtp(toMsg91(mobile), otp))) throw new HttpError(400, 'Wrong or expired code')
    await prisma.otpThrottle.update({ where: { mobile }, data: { attempts: 0, lockedUntil: null } })
  },
}
