function TaskItem({ task, onToggleTask, onDeleteTask }) {
    return (
        <li className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
            <span className="task-item__text">{task.text}</span>

            <div className="task-item__actions">
                <button
                    type="button"
                    className={`btn btn--done ${task.completed ? 'btn--done-active' : ''}`}
                    onClick={() => onToggleTask(task.id)}
                >
                    Выполнено
                </button>
                <button
                    type="button"
                    className="btn btn--delete"
                    onClick={() => onDeleteTask(task.id)}
                >
                    Удалить
                </button>
            </div>
        </li>
    );
}

export default TaskItem;