// Validates request parts with Zod schemas: { body, query, params }.
// Parsed query and params are stored on res.locals.
export function validate(schemas) {
  return (req, res, next) => {
    if (schemas.body) req.body = schemas.body.parse(req.body)
    if (schemas.query) res.locals.query = schemas.query.parse(req.query)
    if (schemas.params) res.locals.params = schemas.params.parse(req.params)
    next()
  }
}
