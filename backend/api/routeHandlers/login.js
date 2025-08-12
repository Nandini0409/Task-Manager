const inputValidator = require('../utils/validation')
const {findUser} = require('../utils/findInDb')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const secretKey = process.env.JWT_SECRET_KEY
const {createToken} = require('../utils/token')


const login = async (req, res) => {
  try {
    const checkUserInput = inputValidator(req.body)
    if (!checkUserInput.isValid) {
      return res.status(400).json({ error: checkUserInput.error })
    }
    const user = await findUser(req.body.email)
    if (user === null) {
      return res.status(404).json({ error: "Account doesn't exist! try signup instead." })
    }
    const passwordMatch = await bcrypt.compare(req.body.password, user.password)
    if (!passwordMatch) {
      return res.status(400).json({ error: "wrong password!" })
    }
    const token = createToken(user._id, user.email)

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    })
    console.log(token)
   
    return res.status(200).json({id : user._id})
  }
  catch (e) {
    console.log(e)
    return res.status(500).json({ error: "Unexpected error occurred!" })
  }
}

module.exports = login;