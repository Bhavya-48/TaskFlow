import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import { useState } from 'react'

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Study React",
      priority: "High",
      status: "Pending"
    },
    {
      id: 2,
      title: "Practise Tailwind CSS",
      priority: "Medium",
      status: "Pending"
    },
    {
      id: 3,
      title: "Complete TaskFlow",
      priority: "Low",
      status: "Completed"
    }
  ])

  function addTask(newTask) {
  setTasks([...tasks, newTask])
}
  function deleteTask(id) {
  setTasks((prevTasks) => {
    return prevTasks.filter((task) => task.id !== id)
  })
}
  function updateTaskStatus(id) {
  setTasks((prevTasks) => {
    return prevTasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          status: task.status === "Pending" ? "Completed" : "Pending"
        }
      }

      return task
    })
  })
}

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Dashboard tasks={tasks} addTask={addTask} deleteTask={deleteTask} updateTaskStatus={updateTaskStatus} />
    </div>
  )
}

export default App