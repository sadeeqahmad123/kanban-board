
const TaskCard = ({ task, onEdit, onDelete, onDragStart}) => {

    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "completed";

  return (
    <article
        className="task-card"
        draggable
        onDragStart={(e) => onDragStart(e, task)}
        >

            <div className="task-card-header">

                <h3>{task.title}</h3>
                <span className={`priority-${task.priority}`}>{task.priority}</span>
            </div>

            {task.description && (
                <p>{task.description}</p>
            )}

            {task.dueDate && (
                <p className={isOverdue ? "overdue" : ""}>
                    Due: {task.dueDate}
                    {isOverdue && "(Overdue)"}
                </p>
            )}

            <div className="task-actions">

                <button onClick={() => onEdit(task)}>Edit</button>
                <button onClick={() => onDelete(task.id)}>Delete</button>

            </div>

        </article>

  )

}

export default TaskCard
