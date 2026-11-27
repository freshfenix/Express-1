export const validateTitle = (req, res, next) => {
  if (typeof req.body?.title !== 'string' || req.body.title.trim().length === 0) {
    return res.status(400).send('Bad Request')
  }
  req.validatedTitle = req.body.title.trim()
  next()
}
