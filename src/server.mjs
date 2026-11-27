import express from 'express'
import usersRoutes from './routes/usersRoutes.mjs'
import articlesRoutes from './routes/articlesRoutes.mjs'
import { requestLogger } from './middleware/logger.mjs'
import { sessionMiddleware } from './middleware/session.mjs'
import { notFoundHandler, errorHandler } from './middleware/errorHandlers.mjs'
import { users } from './models/users.mjs'
import { articles } from './models/articles.mjs'

const app = express()

app.use(express.json())
app.use(sessionMiddleware)

app.get('/', requestLogger, (req, res) => {
  res.status(200).send('Get root route')
})

app.use('/users', usersRoutes)
app.use('/articles', articlesRoutes)

app.get('/error-test', (req, res, next) => {
  next(new Error('Test error'))
})

app.use(notFoundHandler)
app.use(errorHandler)

const port = Number(process.env.PORT) || 3000
const server = app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})

export { app, server, users, articles }
