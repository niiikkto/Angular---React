import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
            <h1>404</h1>
            <p>Страница не найдена</p>
            <Link to="/">Вернуться на главную</Link>
        </div>
    );
}

export default NotFound;