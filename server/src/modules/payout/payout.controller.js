export const payoutController = {
  me(_req, res) {
    res.json({ module: 'payout', user: res.locals.user })
  },
}
