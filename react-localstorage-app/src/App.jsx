import { useState } from 'react';
import PersistentCounter from './components/PersistentCounter';
import ThemeToggle from './components/ThemeToggle';
import NoteDraft from './components/NoteDraft';

function App() {
  // Счётчик пересоздания дерева компонентов после полного сброса
  const [resetVersion, setResetVersion] = useState(0);

  // Задание 4: Очистка с подтверждением
  function handleResetAll() {
    const isConfirmed = window.confirm(
      'Вы уверены, что хотите сбросить счётчик, черновик заметки и настройки темы?'
    );

    if (!isConfirmed) return;

    localStorage.removeItem('practice7-counter');
    localStorage.removeItem('practice7-note');
    localStorage.removeItem('practice7-theme');
    document.documentElement.setAttribute('data-theme', 'light');

    // Увеличиваем ключ, чтобы компоненты перемонтировались со значениями по умолчанию
    setResetVersion((prev) => prev + 1);
  }

  return (
    <div key={resetVersion} className="container">
      <header className="header">
        <h1>LocalStorage</h1>
        {/* Задание 2: Переключатель темы */}
        <ThemeToggle />
      </header>

      <main>
        {/* Задание 1: Счётчик */}
        <PersistentCounter />

        {/* Задание 3: Черновик заметки */}
        <NoteDraft />

        {/* Задание 4: Кнопка полного сброса */}
        <div style={{ marginTop: '24px', textAlign: 'right' }}>
          <button onClick={handleResetAll} className="danger-btn">
            Сбросить всё
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;