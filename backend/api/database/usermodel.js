const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({
  name :{
    type : String,
    required : [true, "Your name is required"],
    unique : false,
  },
  email : {
    type : String,
    required : [true, "Your email is required"],
    unique : true,
  },
  password : {
    type : String,
    required : [true, "Password is required"]
  },
})

userSchema.pre('save', async function(){
  this.password = await bcrypt.hash(this.password, 12)
})

const User = new mongoose.model('User', userSchema)

module.exports = User;