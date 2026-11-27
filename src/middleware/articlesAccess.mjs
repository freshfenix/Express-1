export const articlesAccess = (req, res, next) => {
  const role = req.get('x-user-role')

  if (role && !['admin', 'editor', 'viewer'].includes(role.toLowerCase())) {
    return res.status(403).send('Forbidden')
  }

  if (['POST', 'PUT', 'DELETE'].includes(req.method) &&
      role && !['admin', 'editor'].includes(role.toLowerCase())) {
    return res.status(403).send('Forbidden')
  }

  next()
}
