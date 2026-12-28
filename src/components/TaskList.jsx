import TaskCard from "./TaskCard"

function TaskList(props) {
  return (
    <div className="mt-8 space-y-4">

      <h2 className="text-xl font-bold text-gray-800">
        My Tasks
      </h2>

      {props.tasks.map((task) => (
        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          priority={task.priority}
          status={task.status}
          deleteTask={props.deleteTask}
          updateTaskStatus={props.updateTaskStatus}
        />
      ))}

    </div>
  )
}

export default TaskList