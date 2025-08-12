const User = require('../database/usermodel')
const Task = require('../database/taskinfo')

const findUser = async (email)=>{
  const user = await User.findOne({email: email})
  return user
}

const findTasks = async (id)=>{
   const userTask = await Task.findOne({userId: id})
   console.log(userTask)
   return userTask
}

module.exports = {findUser, findTasks};