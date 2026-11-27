import session from 'express-session'

export const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || 'express-hw01-session-secret',
  resave: false,
  saveUninitialized: true,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: false
  }
})
