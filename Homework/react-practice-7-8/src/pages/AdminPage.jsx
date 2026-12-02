import { Navigate } from 'react-router-dom';

function AdminPage({ isAdmin }) {
    // Задание 7: редирект на главную, если нет прав администратора
    if (!isAdmin) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="card">
            <h1>🔒 Панель администратора</h1>
            <p>Добро пожаловать! Этот раздел виден только при <code>isAdmin === true</code>.</p>
        </div>
    );
}

export default AdminPage;