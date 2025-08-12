const { verifyToken } = require('../utils/token')

const profile = async (req, res) => {
  try {
    const token = req.cookies.token
    if (!token) {
      return res.status(401).json({ error: "Token is missing!" })
    }
    const verifiedToken = await verifyToken(token)
    return res.status(200).send("authentication successfull!")
  }
  catch (e) {
    if (e === 401) {
      return res.status(401).json({ error: "token is invalid/expired! redirect to login page." })
    }
  }
}

module.exports = profile;