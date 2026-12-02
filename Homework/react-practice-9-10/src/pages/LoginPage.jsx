import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
    const [name, setName] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        if (!name.trim()) return;
        login(name);
        navigate('/cart');
    }

    return (
        <div style={{ maxWidth: '400px', margin: '40px auto' }}>
            <div className="card">
                <h1 style={{ marginTop: 0, fontSize: '20px' }}>Вход в аккаунт</h1>
                <p style={{ fontSize: '14px', color: 'var(--muted)' }}>
                    Для доступа к корзине необходимо авторизоваться.
                </p>
                <form
                    onSubmit={handleSubmit}
                    style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                >
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Введите ваше имя"
                        required
                    />
                    <button type="submit" className="primary">
                        Войти
                    </button>
                </form>
            </div>
        </div>
    );
}

export default LoginPage;