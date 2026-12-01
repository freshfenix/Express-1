import { randomUUID } from 'node:crypto'
import { articles } from '../models/articles.mjs'
import { sendResource } from '../utils/resourceResponse.mjs'
import { sendText } from '../utils/sendText.mjs'

export const getArticles = (req, res) => {
  const result = Array.from(articles, ([id, article]) => ({ id, title: article.title }))
  sendResource(req, res, 200, result, {
    view: 'articles/index.ejs',
    locals: { articles: result }
  })
}

export const createArticle = (req, res) => {
  const id = randomUUID()
  const title = req.validatedFields.title
  articles.set(id, { title })
  sendResource(req, res, 201, { id, title })
}

export const getArticle = (req, res) => {
  const id = req.params.articleId
  const article = articles.get(id)
  if (!article) return sendText(res, 404, 'Not Found')
  const result = { id, title: article.title }
  sendResource(req, res, 200, result, {
    view: 'articles/show.ejs',
    locals: { article: result }
  })
}

export const updateArticle = (req, res) => {
  const id = req.params.articleId
  const title = req.validatedFields.title
  articles.set(id, { title })
  sendResource(req, res, 200, { id, title })
}

export const deleteArticle = (req, res) => {
  const id = req.params.articleId
  if (!articles.has(id)) return sendText(res, 404, 'Not Found')
  articles.delete(id)
  res.status(204).send()
}
