import TaskSummary from "./TaskSummary"
import TaskList from "./TaskList"
import AddTaskForm from "./AddTaskForm"

function Dashboard(props) {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold text-gray-800">
        Welcome to TaskFlow!
      </h2>

      <p className="text-gray-500 mt-2">
        Let's get things done today.
      </p>
      <AddTaskForm addTask={props.addTask} />
      <TaskSummary tasks={props.tasks} />
      <TaskList tasks={props.tasks} deleteTask={props.deleteTask} updateTaskStatus={props.updateTaskStatus} />
    </main>
  )
}

export default Dashboard
