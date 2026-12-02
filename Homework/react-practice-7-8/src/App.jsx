import { useEffect, useState } from 'react';
import { Routes, Route, NavLink, Outlet } from 'react-router-dom';
import { useLocalStorage } from './hooks/useLocalStorage';

import Home from './pages/Home';
import About from './pages/About';
import PostsList from './pages/PostsList';
import PostDetail from './pages/PostDetail';
import UsersList from './pages/UsersList';
import UserProfile from './pages/UserProfile';
import AdminPage from './pages/AdminPage';
import NotFound from './pages/NotFound';

function Layout({ theme, toggleTheme, isAdmin, setIsAdmin, onResetAll }) {
  const linkStyle = ({ isActive }) => ({
    fontWeight: isActive ? 'bold' : 'normal',
    color: isActive ? 'var(--accent-color)' : 'var(--text-color)',
    textDecoration: 'none',
    padding: '6px 10px',
  });

  return (
    <div>
      <header
        style={{
          borderBottom: '1px solid var(--border-color)',
          background: 'var(--card-bg)',
          padding: '12px 20px',
        }}
      >
        <div
          style={{
            maxWidth: 850,
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          {/* Навигация */}
          <nav style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            <NavLink to="/" style={linkStyle}>Главная</NavLink>
            <NavLink to="/posts" style={linkStyle}>Блог</NavLink>
            <NavLink to="/users" style={linkStyle}>Пользователи</NavLink>
            <NavLink to="/about" style={linkStyle}>О нас</NavLink>
            <NavLink to="/admin" style={linkStyle}>Админка</NavLink>
          </nav>

          {/* Панель управления: Тема (Задание 2), Админ-режим (Задание 7), Сброс (Задание 4) */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <label style={{ fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={isAdmin}
                onChange={(e) => setIsAdmin(e.target.checked)}
              />
              isAdmin
            </label>

            <button onClick={toggleTheme} title="Переключить тему">
              {theme === 'light' ? '🌙 Тёмная' : '☀️ Светлая'}
            </button>

            <button
              onClick={onResetAll}
              style={{ color: '#ef4444', borderColor: '#ef4444' }}
            >
              Сбросить всё
            </button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 850, margin: '0 auto', padding: '24px 20px' }}>
        <Outlet />
      </main>
    </div>
  );
}

function App() {
  // Задание 2: Тема в localStorage
  const [theme, setTheme] = useLocalStorage('practice-theme', 'light');

  // Задание 7: Переменная прав доступа (можно переключать чекбоксом в шапке для проверки)
  const [isAdmin, setIsAdmin] = useState(false);

  // Применяем тему к тегу <html> при загрузке и изменении
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  // Задание 4: Очистка всех данных с подтверждением
  function handleResetAll() {
    if (window.confirm('Вы уверены, что хотите сбросить счётчик, заметку и настройки темы?')) {
      localStorage.removeItem('practice-counter');
      localStorage.removeItem('practice-note-draft');
      localStorage.removeItem('practice-theme');
      window.location.reload();
    }
  }

  return (
    <Routes>
      <Route
        element={
          <Layout
            theme={theme}
            toggleTheme={toggleTheme}
            isAdmin={isAdmin}
            setIsAdmin={setIsAdmin}
            onResetAll={handleResetAll}
          />
        }
      >
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* Задание 5: Маршруты блога */}
        <Route path="/posts" element={<PostsList />} />
        <Route path="/posts/:id" element={<PostDetail />} />

        {/* Задания 6 и 8: Пользователи и профиль */}
        <Route path="/users" element={<UsersList />} />
        <Route path="/users/:userId" element={<UserProfile />} />

        {/* Задание 7: Защищённый маршрут */}
        <Route path="/admin" element={<AdminPage isAdmin={isAdmin} />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;