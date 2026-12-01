import { randomUUID } from 'node:crypto'
import { users } from '../models/users.mjs'
import { sendResource } from '../utils/resourceResponse.mjs'
import { sendText } from '../utils/sendText.mjs'

export const getUsers = (req, res) => {
  const result = Array.from(users, ([id, user]) => ({ id, name: user.name }))
  sendResource(req, res, 200, result, {
    view: 'users/index.pug',
    locals: { users: result }
  })
}

export const createUser = (req, res) => {
  const id = randomUUID()
  const name = req.validatedFields.name
  users.set(id, { name })
  sendResource(req, res, 201, { id, name })
}

export const getUser = (req, res) => {
  const id = req.params.userId
  const user = users.get(id)
  if (!user) return sendText(res, 404, 'Not Found')
  const result = { id, name: user.name }
  sendResource(req, res, 200, result, {
    view: 'users/show.pug',
    locals: { user: result }
  })
}

export const updateUser = (req, res) => {
  const id = req.params.userId
  const name = req.validatedFields.name
  users.set(id, { name })
  sendResource(req, res, 200, { id, name })
}

export const deleteUser = (req, res) => {
  const id = req.params.userId
  if (!users.has(id)) return sendText(res, 404, 'Not Found')
  users.delete(id)
  res.status(204).send()
}
