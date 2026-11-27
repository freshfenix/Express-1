import { Router } from 'express'
import {
  getUsers, createUser, getUser, updateUser, deleteUser
} from '../controllers/usersController.mjs'
import { authentication } from '../middleware/auth.mjs'
import { validateName } from '../middleware/validation.mjs'

const router = Router()

router.get('/', authentication, getUsers)
router.post('/', authentication, validateName, createUser)
router.get('/:userId', authentication, getUser)
router.put('/:userId', authentication, updateUser)
router.delete('/:userId', authentication, deleteUser)

export default router
