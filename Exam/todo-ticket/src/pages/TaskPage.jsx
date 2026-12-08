import { useState } from 'react';
import { INITIAL_TASKS } from '../data/mockTasks';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

function TaskPage() {
    const [tasks, setTasks] = useState(INITIAL_TASKS);

    const handleAddTask = (text) => {
        const newTask = {
            id: Date.now(),
            text,
            completed: false,
        };
        setTasks((prevTasks) => [newTask, ...prevTasks]);
    };

    const handleToggleTask = (id) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const handleDeleteTask = (id) => {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    };

    const totalCount = tasks.length;
    const completedCount = tasks.filter((task) => task.completed).length;

    return (
        <section className="page">
            <div className="page__header">
                <h1 className="page__title">Мои задачи</h1>
                <p className="task-counter">
                    Всего: <strong>{totalCount}</strong>, выполнено:{' '}
                    <strong>{completedCount}</strong>
                </p>
            </div>

            <TaskForm onAddTask={handleAddTask} />

            <TaskList
                tasks={tasks}
                onToggleTask={handleToggleTask}
                onDeleteTask={handleDeleteTask}
            />
        </section>
    );
}

export default TaskPage;