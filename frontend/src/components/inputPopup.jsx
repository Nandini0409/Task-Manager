import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

const InputPopup = (prop) => {
  const [taskInfo, setTaskInfo] = useState({
    name: '',
    description: '',
    type: '',
    priority: '',
    deadline: ''
  })
  const userId = localStorage.getItem('id')

  const handleClick = (e) => {
    const { name, value } = e.target
    setTaskInfo({ ...taskInfo, [name]: value })
  }

  const saveTask = async () => {
    await axios.post('http://localhost:5050/tasks', { userId, taskInfo })
      .then((res) => {
        console.log("Task added!", res)
      })
      .catch(e => {
        console.log(e)
      })
  }

  if (prop.state === true) {
    return (
      <div>
        <label htmlFor="name">Task:</label>
        <input type="text" name="name" id="name" onChange={handleClick} />

        <label htmlFor="description">Task description:</label>
        <input type="text" name="description" id="description" onChange={handleClick} />

        <label htmlFor="type">Select the task type or create a custom category:</label>
        <select name="type" id="type" onChange={handleClick}>
          <option defaultValue={""}></option>
          <option value="personal">Personal</option>
          <option value="report">Report</option>
          <option value="office">Office</option>
        </select>

        <label htmlFor="priority">set the priority of task: </label>
        <div>
          <label><input type="radio" name="priority" value="high" onChange={handleClick} />High</label>
          <label><input type="radio" name="priority" value="medium" onChange={handleClick} />Medium</label>
          <label><input type="radio" name="priority" value="low" onChange={handleClick} />Low</label>
        </div>

        <label htmlFor="deadline">Deadline</label>
        <input type="date" name="deadline" id="deadline" onChange={handleClick} />

        <button onClick={saveTask}>Save Task</button>
      </div>
    )
  }
  return null
}

export default InputPopup;