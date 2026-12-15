export const donationController = {
  me(_req, res) {
    res.json({ module: 'donation', user: res.locals.user })
  },
}
