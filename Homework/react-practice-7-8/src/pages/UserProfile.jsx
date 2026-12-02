import { Link, useParams, useNavigate } from 'react-router-dom';
import { users } from '../data/mockData';

function UserProfile() {
    const { userId } = useParams();
    const navigate = useNavigate();
    const user = users.find((u) => u.id === Number(userId));

    return (
        <div>
            {/* Задание 6: Хлебные крошки */}
            <nav
                aria-label="Breadcrumb"
                style={{
                    marginBottom: '16px',
                    fontSize: '14px',
                    color: 'var(--muted-color)',
                }}
            >
                <Link to="/">Главная</Link>
                {' / '}
                <Link to="/users">Пользователи</Link>
                {' / '}
                <span>{user ? user.name : 'Не найден'}</span>
            </nav>

            {!user ? (
                <div className="card">
                    <h1>Пользователь #{userId} не найден</h1>
                    <button onClick={() => navigate('/users')}>К списку пользователей</button>
                </div>
            ) : (
                <div className="card">
                    <h1>{user.name}</h1>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Город:</strong> {user.city}</p>
                    <button onClick={() => navigate(-1)}>← Назад</button>
                </div>
            )}
        </div>
    );
}

export default UserProfile;