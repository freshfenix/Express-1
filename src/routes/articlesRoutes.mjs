import { Router } from 'express'
import {
  getArticles, createArticle, getArticle, updateArticle, deleteArticle
} from '../controllers/articlesController.mjs'
import { articlesAccess } from '../middleware/articlesAccess.mjs'
import { validateTitle } from '../middleware/titleValidation.mjs'

const router = Router()

router.get('/', articlesAccess, getArticles)
router.post('/', articlesAccess, validateTitle, createArticle)
router.get('/:articleId', articlesAccess, getArticle)
router.put('/:articleId', articlesAccess, updateArticle)
router.delete('/:articleId', articlesAccess, deleteArticle)

export default router
