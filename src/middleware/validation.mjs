const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim().length > 0

export const validateName = (req, res, next) => {
  if (!isNonEmptyString(req.body?.name)) {
    return res.status(400).send('Bad Request')
  }
  req.validatedName = req.body.name.trim()
  next()
}
