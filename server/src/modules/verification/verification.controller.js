export const verificationController = {
  me(_req, res) {
    res.json({ module: 'verification', user: res.locals.user })
  },
}
