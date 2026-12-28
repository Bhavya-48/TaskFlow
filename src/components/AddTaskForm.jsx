import { useState } from 'react'

function AddTaskForm(props) {
  const [title, setTitle] = useState("")
  const [priority, setPriority] = useState("Medium")
  function handleSubmit(e) {
  e.preventDefault()

  const newTask = {
    id: Date.now(),
    title: title,
    priority: priority,
    status: "Pending"
  }

  props.addTask(newTask)

  setTitle("")
  setPriority("Medium")
}
  return (
    <div>
        <form className="bg-white p-6 rounded-xl shadow-sm mt-8" onSubmit={handleSubmit}>
         <h2 className="text-xl font-bold text-gray-800 mb-4"> Add a New Task
        </h2>

        <input
             type="text"
            placeholder="Enter task title"
             value={title}
             onChange={(e) => setTitle(e.target.value)}
             className="w-full border border-gray-300 rounded-lg p-3"
        />
            <select
             value={priority}
             onChange={(e) => setPriority(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 mt-4"
            >                                  
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
            </select>
             
        <button
        type="submit"
        className="bg-blue-600 text-white px-5 py-3 rounded-lg mt-4 hover:bg-blue-700"
        >
        Add Task
        </button>
        </form>
    </div>
  )
}

export default AddTaskForm