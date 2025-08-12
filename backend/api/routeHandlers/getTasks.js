const { findTasks } = require('../utils/findInDb')

const getTask = async (req, res, id) => {
  console.log(id)
  const tasks = await findTasks(id)
  return res.status(200).json(tasks)
}

module.exports = getTask