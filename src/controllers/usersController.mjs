import { users } from '../models/users.mjs'

const sendResource = (res, status, value) => {
  if (reqAcceptsText(res.req)) {
    return res.status(status).type('text/plain').send(JSON.stringify(value))
  }
  return res.status(status).json(value)
}

const reqAcceptsText = (req) => {
  const accept = req.get('accept') || ''
  return accept.includes('text/plain') && !accept.includes('application/json')
}

export const getUsers = (req, res) => {
  const result = Array.from(users, ([id, user]) => ({ id, name: user.name }))
  sendResource(res, 200, result)
}

export const createUser = (req, res) => {
  const id = `user-${Date.now()}`
  const name = req.validatedName
  users.set(id, { name })
  sendResource(res, 201, { id, name })
}

export const getUser = (req, res) => {
  const id = req.params.userId
  const user = users.get(id)
  if (!user) return res.status(404).send('Not Found')
  sendResource(res, 200, { id, name: user.name })
}

export const updateUser = (req, res) => {
  const id = req.params.userId
  if (!users.has(id)) return res.status(404).send('Not Found')
  if (typeof req.body?.name !== 'string' || req.body.name.trim().length === 0) {
    return res.status(400).send('Bad Request')
  }
  const name = req.body.name.trim()
  users.set(id, { name })
  sendResource(res, 200, { id, name })
}

export const deleteUser = (req, res) => {
  const id = req.params.userId
  if (!users.has(id)) return res.status(404).send('Not Found')
  users.delete(id)
  res.status(204).send()
}
