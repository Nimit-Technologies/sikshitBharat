export const studentController = {
  me(_req, res) {
    res.json({ module: 'student', user: res.locals.user })
  },
}
