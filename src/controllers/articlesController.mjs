import { articles } from '../models/articles.mjs'

const sendResource = (res, status, value) => {
  const accept = res.req.get('accept') || ''
  if (accept.includes('text/plain') && !accept.includes('application/json')) {
    return res.status(status).type('text/plain').send(JSON.stringify(value))
  }
  return res.status(status).json(value)
}

export const getArticles = (req, res) => {
  const result = Array.from(articles, ([id, article]) => ({ id, title: article.title }))
  sendResource(res, 200, result)
}

export const createArticle = (req, res) => {
  const id = `article-${Date.now()}`
  const title = req.validatedTitle
  articles.set(id, { title })
  sendResource(res, 201, { id, title })
}

export const getArticle = (req, res) => {
  const id = req.params.articleId
  const article = articles.get(id)
  if (!article) return res.status(404).send('Not Found')
  sendResource(res, 200, { id, title: article.title })
}

export const updateArticle = (req, res) => {
  const id = req.params.articleId
  if (!articles.has(id)) return res.status(404).send('Not Found')
  if (typeof req.body?.title !== 'string' || req.body.title.trim().length === 0) {
    return res.status(400).send('Bad Request')
  }
  const title = req.body.title.trim()
  articles.set(id, { title })
  sendResource(res, 200, { id, title })
}

export const deleteArticle = (req, res) => {
  const id = req.params.articleId
  if (!articles.has(id)) return res.status(404).send('Not Found')
  articles.delete(id)
  res.status(204).send()
}
