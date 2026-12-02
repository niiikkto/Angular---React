import { useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

function ThemeToggle() {
    const [theme, setTheme] = useLocalStorage('practice7-theme', 'light');

    // Синхронизируем атрибут на <html> при переключении
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    function toggleTheme() {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    }

    return (
        <button onClick={toggleTheme} className="theme-btn">
            {theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
        </button>
    );
}

export default ThemeToggle;