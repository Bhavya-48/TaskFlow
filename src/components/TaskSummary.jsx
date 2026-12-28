
function TaskSummary(props) {
  const totalTasks = props.tasks.length

  const pendingTasks = props.tasks.filter((task) => {
  return task.status === "Pending"
  }).length

  const completedTasks = props.tasks.filter((task) => {
  return task.status === "Completed"
  }).length
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h3 className="text-2xl font-bold text-gray-800">{totalTasks}</h3>
        <p className="text-gray-500 mt-1">Total Tasks</p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h3 className="text-2xl font-bold text-yellow-600">{pendingTasks}</h3>
        <p className="text-gray-500 mt-1">Pending</p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h3 className="text-2xl font-bold text-green-600">{completedTasks}</h3>
        <p className="text-gray-500 mt-1">Completed</p>
      </div>

    </div>
  )
}

export default TaskSummary
