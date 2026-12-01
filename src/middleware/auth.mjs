import { sendText } from '../utils/sendText.mjs'

export const authentication = (req, res, next) => {
  const apiKey = req.get('x-api-key')
  const authorization = req.get('authorization')

  if (apiKey && apiKey !== 'test-api-key') {
    return sendText(res, 401, 'Unauthorized')
  }

  if (authorization) {
    const match = authorization.match(/^Bearer\s+(.+)$/i)
    if (!match || !match[1].trim()) {
      return sendText(res, 401, 'Unauthorized')
    }
  }

  req.auth = apiKey ? { authenticated: true, type: 'api-key' } : { authenticated: false }
  next()
}
