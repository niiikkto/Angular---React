import { Link } from 'react-router-dom';

export default function NotFoundPage() {
    return (
        <div className="container" style={{ textAlign: 'center', paddingTop: '60px' }}>
            <div className="card">
                <h1 style={{ marginTop: 0 }}>404</h1>
                <p style={{ color: '#52525b' }}>Страница не найдена</p>
                <Link to="/">На главную</Link>
            </div>
        </div>
    );
}