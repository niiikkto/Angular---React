import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getUser } from '../api/users';

export default function UserDetailPage() {
    const { id } = useParams<{ id: string }>();

    const { data, isLoading, isError } = useQuery({
        queryKey: ['users', id],
        queryFn: () => getUser(id!),
        enabled: Boolean(id),
        retry: false,
    });

    if (isLoading) return <p>Загрузка профиля...</p>;
    if (isError || !data) {
        return (
            <div className="card">
                <p style={{ marginTop: 0 }}>Пользователь не найден</p>
                <Link to="/users">К списку пользователей</Link>
            </div>
        );
    }

    return (
        <div className="card">
            <div style={{ marginBottom: '12px' }}>
                <Link to="/users">К списку пользователей</Link>
            </div>
            <h1 style={{ marginTop: 0, fontSize: '20px' }}>{data.name}</h1>
            <p style={{ margin: '6px 0' }}>
                <strong>Логин:</strong> {data.username}
            </p>
            <p style={{ margin: '6px 0' }}>
                <strong>Email:</strong> {data.email}
            </p>
            <p style={{ margin: '6px 0' }}>
                <strong>Телефон:</strong> {data.phone}
            </p>
            <p style={{ margin: '6px 0' }}>
                <strong>Сайт:</strong> {data.website}
            </p>
            <p style={{ margin: '6px 0' }}>
                <strong>Компания:</strong> {data.company.name}
            </p>
            <p style={{ margin: '6px 0' }}>
                <strong>Город:</strong> {data.address.city}, {data.address.street}
            </p>
        </div>
    );
}