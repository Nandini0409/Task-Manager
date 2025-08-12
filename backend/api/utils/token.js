const jwt = require('jsonwebtoken')
const secretKey = process.env.JWT_SECRET_KEY
require('dotenv').config()

const createToken = (userId, email) => {
  const token = jwt.sign({ id: userId, email: email }, secretKey, { expiresIn: '7d' })
  return token
}

const verifyToken = (token) => {
  try {
    const decodedToken = jwt.verify(token, secretKey)
    if (!decodedToken) {
      throw 401
    }
    return decodedToken
  }
  catch (e) {
    return e
  }
}

module.exports = { createToken, verifyToken }