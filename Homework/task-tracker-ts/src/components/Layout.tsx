import { NavLink, Outlet } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export default function Layout() {
    const { favorites, clearFavorites } = useFavorites();

    const linkStyle = ({ isActive }: { isActive: boolean }) => ({
        padding: '7px 14px',
        borderRadius: '6px',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: isActive ? 600 : 400,
        color: isActive ? '#ffffff' : '#3f3f46',
        background: isActive ? '#2563eb' : 'transparent',
    });

    return (
        <div>
            <header
                style={{
                    background: '#ffffff',
                    borderBottom: '1px solid #e4e4e7',
                }}
            >
                <div
                    className="container"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        paddingTop: '12px',
                        paddingBottom: '12px',
                        flexWrap: 'wrap',
                    }}
                >
                    <NavLink to="/" style={linkStyle} end>
                        Главная
                    </NavLink>
                    <NavLink to="/tasks" style={linkStyle}>
                        Задачи
                    </NavLink>
                    <NavLink to="/users" style={linkStyle}>
                        Пользователи
                    </NavLink>

                    <div
                        style={{
                            marginLeft: 'auto',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                        }}
                    >
                        <span style={{ fontSize: '14px', color: '#52525b' }}>
                            Избранное: <strong>{favorites.length}</strong>
                        </span>
                        {favorites.length > 0 && (
                            <button className="danger" onClick={clearFavorites}>
                                Очистить избранное
                            </button>
                        )}
                    </div>
                </div>
            </header>

            <main className="container">
                <Outlet />
            </main>
        </div>
    );
}