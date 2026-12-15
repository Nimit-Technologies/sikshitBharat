export const donorController = {
  me(_req, res) {
    res.json({ module: 'donor', user: res.locals.user })
  },
}
