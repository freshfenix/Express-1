import express from 'express'
import pug from 'pug'
import ejs from 'ejs'
import compression from 'compression'
import helmet from 'helmet'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import usersRoutes from './routes/usersRoutes.mjs'
import articlesRoutes from './routes/articlesRoutes.mjs'
import { requestLogger } from './middleware/logger.mjs'
import { sessionMiddleware } from './middleware/session.mjs'
import { notFoundHandler, errorHandler } from './middleware/errorHandlers.mjs'
import { preventDynamicResponseCaching } from './middleware/httpHeaders.mjs'
import { users } from './models/users.mjs'
import { articles } from './models/articles.mjs'
import { sendText } from './utils/sendText.mjs'

const app = express()
const currentDirectory = path.dirname(fileURLToPath(import.meta.url))

app.engine('pug', pug.__express)
app.engine('ejs', ejs.__express)
app.set('views', path.join(currentDirectory, 'views'))
app.use(helmet())
app.use(compression())
app.use(requestLogger)
app.use(express.json({ limit: '100kb', strict: true }))
app.use('/styles', express.static(path.join(currentDirectory, 'public'), {
  maxAge: '1h',
  etag: true,
  lastModified: true
}))
app.use(preventDynamicResponseCaching)
app.use(sessionMiddleware)

app.get('/', (req, res) => {
  res.status(200).type('text/plain').send('Get root route')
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
