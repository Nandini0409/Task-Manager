const mongoose = require('mongoose')

const taskInfoSchema = new mongoose.Schema({
  userId: String,
  tasks: Object
})

const Task = new mongoose.model('Task', taskInfoSchema)

module.exports = Task;