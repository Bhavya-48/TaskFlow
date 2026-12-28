function TaskCard(props) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800">
        {props.title}
      </h3>

      <div className="flex justify-between items-center mt-4">
        <div className="flex items-center gap-4">
        <span className="text-sm text-yellow-600">
            {props.priority}
        </span>

        <span className="text-sm text-gray-500">
            {props.status}
        </span>
        </div>
      <button
      onClick={() => props.updateTaskStatus(props.id)}
      className="text-green-600 text-sm font-medium hover:text-green-700"
      >
     {props.status === "Pending" ? "Mark Completed" : "Mark Pending"}
      </button>
      <button
        onClick={() => props.deleteTask(props.id)}
        className="text-red-500 text-sm font-medium mt-4 hover:text-red-700"
      >
      Delete
      </button>
    </div>
    </div>
  )
}

export default TaskCard