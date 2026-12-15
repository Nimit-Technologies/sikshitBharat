export const instituteController = {
  me(_req, res) {
    res.json({ module: 'institute', user: res.locals.user })
  },
}
