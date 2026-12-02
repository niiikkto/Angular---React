import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';

function Home() {
    // Задание 1: Счётчик с сохранением в localStorage
    const [count, setCount] = useLocalStorage('practice-counter', 0);

    // Задание 3: Черновик заметки с автосохранением каждые 500 мс (debounce)
    const [savedDraft, setSavedDraft] = useLocalStorage('practice-note-draft', '');
    const [noteText, setNoteText] = useState(savedDraft);
    const [saveStatus, setSaveStatus] = useState('Сохранено');

    // Синхронизируем локальный input, если хранилище очистили извне (например, кнопкой "Сбросить всё")
    useEffect(() => {
        setNoteText(savedDraft);
    }, [savedDraft]);

    // Debounce-эффект: ждём 500 мс после последнего нажатия клавиши
    useEffect(() => {
        if (noteText === savedDraft) return;

        setSaveStatus('Сохранение...');
        const timerId = setTimeout(() => {
            setSavedDraft(noteText);
            setSaveStatus('Сохранено ✓');
        }, 500);

        // Очищаем таймер, если пользователь продолжил печатать раньше чем через 500 мс
        return () => clearTimeout(timerId);
    }, [noteText, savedDraft, setSavedDraft]);

    return (
        <div>
            <h1>Частей 7 и 8</h1>

            {/* Задание 1 */}
            <div className="card">
                <h2>Счётчик с сохранением</h2>
                <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '12px 0' }}>
                    Значение: {count}
                </p>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => setCount((c) => c - 1)}>-1</button>
                    <button onClick={() => setCount((c) => c + 1)}>+1</button>
                    <button onClick={() => setCount(0)}>Обнулить</button>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--muted-color)', marginBottom: 0 }}>
                    Перезагрузи страницу (F5) — число останется прежним.
                </p>
            </div>

            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ margin: 0 }}>Черновик заметки</h2>
                    <span style={{ fontSize: '13px', color: 'var(--muted-color)' }}>{saveStatus}</span>
                </div>
                <textarea
                    rows={4}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Начни вводить текст заметки..."
                    style={{
                        width: '100%',
                        marginTop: '12px',
                        padding: '10px',
                        borderRadius: '6px',
                        border: '1px solid var(--border-color)',
                        background: 'var(--bg-color)',
                        color: 'var(--text-color)',
                        fontFamily: 'inherit',
                    }}
                />
            </div>

            <div className="card">
                <h2>Быстрые переходы</h2>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    <Link to="/posts">Перейти в блог →</Link>
                    <Link to="/users">Список пользователей (с фильтром) →</Link>
                    <Link to="/admin">Панель администратора →</Link>
                </div>
            </div>
        </div>
    );
}

export default Home;