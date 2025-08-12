const User = require('../database/usermodel')
const inputValidator = require('../utils/validation')
const {findUser} = require('../utils/findInDb')

const signup = async (req, res) => {
  try {
    const checkUserInput = inputValidator(req.body)
    if (!checkUserInput.isValid) {
      return res.status(400).json({ error: checkUserInput.error })
    }
    if (await findUser(req.body.email)) {
      return res.status(409).json({ error: 'The email already registered in the database!' })
    }
    const newUser = new User(req.body)
    await newUser.save()
    
    return res.status(201).json('Account created successfully!')
  }
  catch (e) {
    return res.status(500).json({ error: 'unexpected error occurred!' })
  }
}

module.exports = signup;