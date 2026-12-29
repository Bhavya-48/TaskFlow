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

 // deleting a task
 async function deleteTask(id) {
  try {
    const response = await fetch(`/api/tasks?id=${id}`, {
      method: 'DELETE'
    })

    if (!response.ok) {
      throw new Error("Failed to delete task")
    }

    setTasks((prevTasks) => {
      return prevTasks.filter((task) => task.id !== id)
    })

  } catch (error) {
    console.log("Error deleting task:", error)
  }
}

 // updating task status
async function updateTaskStatus(id) {
  const task = tasks.find((task) => task.id === id)

  const newStatus = task.status === "Pending"
    ? "Completed"
    : "Pending"

  try {
    const response = await fetch(`/api/tasks?id=${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        status: newStatus
      })
    })

    if (!response.ok) {
      throw new Error("Failed to update task status")
    }

    setTasks((prevTasks) => {
      return prevTasks.map((task) => {
        if (task.id === id) {
          return {
            ...task,
            status: newStatus
          }
        }

        return task
      })
    })

  } catch (error) {
    console.log("Error updating task status:", error)
  }
}
       
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Dashboard tasks={tasks} addTask={addTask} deleteTask={deleteTask} updateTaskStatus={updateTaskStatus} />
    </div>
  )
}

export default App