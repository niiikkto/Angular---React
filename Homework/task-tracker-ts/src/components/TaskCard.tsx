import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import type { ApiTask } from '../api/tasks';

interface TaskCardProps {
    task: ApiTask;
    onDelete: (id: number) => void;
}

const TaskCard = memo(function TaskCard({ task, onDelete }: TaskCardProps) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const fav = isFavorite(task.id);

    console.log('render TaskCard:', task.id);

    return (
        <li
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '12px 16px',
                background: '#ffffff',
                border: '1px solid #e4e4e7',
                borderRadius: '8px',
                marginBottom: '8px',
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                <button
                    type="button"
                    onClick={() => toggleFavorite(task.id)}
                    style={{
                        padding: '4px 10px',
                        fontSize: '13px',
                        background: fav ? '#eff6ff' : '#ffffff',
                        borderColor: fav ? '#93c5fd' : '#d4d4d8',
                        color: fav ? '#1d4ed8' : '#52525b',
                    }}
                >
                    {fav ? 'В избранном' : 'В избранное'}
                </button>

                <Link to={`/tasks/${task.id}`} style={{ color: '#18181b', fontWeight: 500 }}>
                    {task.title}
                </Link>
            </div>

            <button
                type="button"
                className="danger"
                onClick={() => onDelete(task.id)}
            >
                Удалить
            </button>
        </li>
    );
});

export default TaskCard;