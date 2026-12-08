import { useState } from 'react';

function TaskForm({ onAddTask }) {
    const [text, setText] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const trimmedText = text.trim();
        if (!trimmedText) {
            setError('Введите текст задачи — пустую строку добавить нельзя.');
            return;
        }

        onAddTask(trimmedText);
        setText('');
        setError('');
    };

    const handleChange = (e) => {
        setText(e.target.value);
        if (error) {
            setError('');
        }
    };

    return (
        <form className="task-form" onSubmit={handleSubmit} noValidate>
            <div className="task-form__row">
                <input
                    type="text"
                    className={`task-form__input ${error ? 'task-form__input--error' : ''}`}
                    placeholder="Что нужно сделать..."
                    value={text}
                    onChange={handleChange}
                />
                <button type="submit" className="btn btn--primary">
                    Добавить
                </button>
            </div>
            {error && <p className="task-form__error">{error}</p>}
        </form>
    );
}

export default TaskForm;