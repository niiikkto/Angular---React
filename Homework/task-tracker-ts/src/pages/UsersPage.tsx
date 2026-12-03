import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getUsers } from '../api/users';

export default function UsersPage() {
    const { data, isLoading, isError, error, refetch } = useQuery({
        queryKey: ['users'],
        queryFn: getUsers,
    });

    if (isLoading) return <p>Загрузка пользователей...</p>;
    if (isError) {
        return (
            <div className="card">
                <p className="error-text" style={{ marginBottom: '12px' }}>
                    Ошибка: {error.message}
                </p>
                <button onClick={() => refetch()}>Повторить</button>
            </div>
        );
    }

    return (
        <div>
            <h1 style={{ marginTop: 0, fontSize: '22px' }}>Пользователи</h1>
            {data?.map((user) => (
                <div
                    key={user.id}
                    className="card"
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '16px',
                        marginBottom: '10px',
                    }}
                >
                    <div>
                        <Link
                            to={`/users/${user.id}`}
                            style={{ fontWeight: 600, fontSize: '15px' }}
                        >
                            {user.name}
                        </Link>
                        <div style={{ fontSize: '13px', color: '#71717a' }}>
                            {user.email} | {user.company.name}
                        </div>
                    </div>

                    <Link to={`/users/${user.id}`}>
                        <button>Профиль</button>
                    </Link>
                </div>
            ))}
        </div>
    );
}