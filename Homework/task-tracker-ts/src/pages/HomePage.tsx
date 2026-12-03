import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export default function HomePage() {
    const { favorites } = useFavorites();

    return (
        <div className="card">
            <h1 style={{ marginTop: 0, fontSize: '22px' }}>Трекер задач</h1>
            <p style={{ color: '#52525b' }}>
                Учебное приложение на React, TypeScript, React Router, TanStack Query и React Hook Form.
            </p>
            <p style={{ color: '#52525b', fontSize: '14px' }}>
                Сохранено в избранном: <strong>{favorites.length}</strong>
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                <Link to="/tasks">
                    <button className="primary">Перейти к задачам</button>
                </Link>
                <Link to="/users">
                    <button>Список пользователей</button>
                </Link>
            </div>
        </div>
    );
}