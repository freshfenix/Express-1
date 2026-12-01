import { sendText } from '../utils/sendText.mjs'

export const resourceExists = (collection, parameter) => (req, res, next) => {
  if (!collection.has(req.params[parameter])) {
    return sendText(res, 404, 'Not Found')
  }
  next()
}
