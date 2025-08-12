const Task = require('../database/taskinfo')

const saveTasks = async (req, res) => {
  try {
    const { userId, taskInfo } = req.body
    const updatedTasks = await Task.findOneAndUpdate(
      { userId },
      { $push: { tasks: taskInfo } },
      { new: true, upsert: true }
    )
    return res.status(200).json({tasks : updatedTasks})
  }
  catch (e) {
    console.log(e)
  }
}

module.exports = saveTasks;