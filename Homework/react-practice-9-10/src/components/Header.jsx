import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function Header() {
    const { theme, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const cartItems = useCart();

    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header
            style={{
                background: 'var(--surface)',
                borderBottom: '1px solid var(--border)',
            }}
        >
            <div
                className="container"
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '14px',
                    paddingBottom: '14px',
                    flexWrap: 'wrap',
                    gap: '12px',
                }}
            >
                <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <NavLink to="/">Каталог</NavLink>
                    <NavLink to="/cart">Корзина ({totalCount})</NavLink>
                </nav>

                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button onClick={toggleTheme}>
                        {theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
                    </button>

                    {user ? (
                        <>
                            <span style={{ fontSize: '14px', color: 'var(--muted)' }}>
                                {user.name}
                            </span>
                            <button onClick={logout}>Выйти</button>
                        </>
                    ) : (
                        <NavLink to="/login">Войти</NavLink>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Header;