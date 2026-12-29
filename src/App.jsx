import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import { useState, useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState([])
  // Fetch tasks from the API when the component mounts
  useEffect(() => {
  async function fetchTasks() {
    try {
  const response = await fetch('/api/tasks')

  if (!response.ok) {
    throw new Error("Failed to fetch tasks")
  }

  const result = await response.json()
  setTasks(result.data)

} catch (error) {
  console.log("Error fetching tasks:", error)
}
  }

  fetchTasks()
}, [])
// adding new task
 async function addTask(newTask) {
  try {
    const response = await fetch('/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newTask)
    })

    if (!response.ok) {
      throw new Error("Failed to add task")
    }

    const result = await response.json()

    setTasks((prevTasks) => [...prevTasks, result.data])

  } catch (error) {
    console.log("Error adding task:", error)
  }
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