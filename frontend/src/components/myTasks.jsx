import axios from 'axios';
import useState from 'react'
const id = localStorage.getItem('id')
async function getTasks() {
    const request = await axios.get(`http://localhost:5050/tasks/${id}`)
    const tasks = request.data.tasks
    return tasks
}

const DynamicData = () => {
    const tasks = getTasks().then((tasks) => {
        console.log((tasks))
        return (
            <div>
                <input type="checkbox" />
                {tasks.map((task) =>
                    <div>
                        <p>{task.name}</p>
                        <p>{task.deadline}</p>
                        <p>{task.type}</p>
                        <p>{task.priority}</p>
                    </div>
                )
                }
            </div>
        )
    })
}

const MyTasks = (props) => {
    if (props.state === true) {
        return (
            <div>
                <div>
                    <p>Today</p>
                    <p>Due Date</p>
                    <p>Type</p>
                    <p>Priority</p>
                </div>
                <DynamicData />
                <DynamicData />
                <DynamicData />
            </div>)
    }
    return (null)
}

export default MyTasks;


