import { useState } from 'react';
import Header from '../components/Header'
import InputPopup from '../components/inputPopup';
import MyTasks from '../components/myTasks';

function Dashboard() {
  const [popupState, setPopupState] = useState(false)
  const [myTasksState, setMyTasksState] = useState(false)

  return (
    <>
      <Header />
      <button onClick={() => { setMyTasksState(true) }}>My tasks</button>
      <button onClick={() => { setPopupState(true) }}>Add task</button>
      <InputPopup state={popupState} />
      <MyTasks state={myTasksState} />
    </>
  )
}

export default Dashboard;