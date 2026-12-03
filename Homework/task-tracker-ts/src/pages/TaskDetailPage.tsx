import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getTask } from '../api/tasks';

export default function TaskDetailPage() {
    const { id } = useParams<{ id: string }>();

    const { data, isLoading, isError } = useQuery({
        queryKey: ['tasks', id],
        queryFn: () => getTask(id!),
        enabled: Boolean(id),
        retry: false,
    });

    if (isLoading) return <p>Загрузка...</p>;
    if (isError || !data) {
        return (
            <div className="card">
                <p style={{ marginTop: 0 }}>Задача не найдена</p>
                <Link to="/tasks">Вернуться к списку задач</Link>
            </div>
        );
    }

    return (
        <div className="card">
            <div style={{ marginBottom: '12px' }}>
                <Link to="/tasks">К списку задач</Link>
            </div>
            <h1 style={{ marginTop: 0, fontSize: '20px' }}>{data.title}</h1>
            {data.body && <p>{data.body}</p>}
            <div style={{ fontSize: '13px', color: '#71717a' }}>
                Автор: пользователь #{data.userId} | Статус:{' '}
                {data.completed ? 'Выполнена' : 'В работе'}
            </div>
        </div>
    );
}