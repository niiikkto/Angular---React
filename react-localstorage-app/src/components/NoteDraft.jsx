import { useEffect, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

function NoteDraft() {
    // То, что реально лежит в localStorage
    const [savedDraft, setSavedDraft] = useLocalStorage('practice7-note', '');
    // Локальный стейт для мгновенного отклика при вводе текста
    const [text, setText] = useState(savedDraft);
    // Индикатор статуса сохранения
    const [status, setStatus] = useState('Сохранено');

    // Если savedDraft сбросили извне (кнопкой "Сбросить всё"), синхронизируем textarea
    useEffect(() => {
        setText(savedDraft);
    }, [savedDraft]);

    // Debounce 500 мс на сохранение в localStorage
    useEffect(() => {
        if (text === savedDraft) return;

        setStatus('Печатает...');
        const timerId = setTimeout(() => {
            setSavedDraft(text);
            setStatus('Сохранено в localStorage ✓');
        }, 500);

        // Если пользователь ввёл новый символ раньше чем через 500 мс — отменяем старый таймер
        return () => clearTimeout(timerId);
    }, [text, savedDraft, setSavedDraft]);

    return (
        <section className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Черновик заметки </h2>
                <span style={{ fontSize: '13px', opacity: 0.75 }}>{status}</span>
            </div>

            <textarea
                rows={5}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Начни вводить заметку... Через 30 секунд после остановки она сохранится."
                style={{
                    width: '100%',
                    marginTop: '10px',
                    padding: '10px',
                    borderRadius: '8px',
                    fontFamily: 'inherit',
                    fontSize: '15px',
                    resize: 'vertical',
                }}
            />
        </section>
    );
}

export default NoteDraft;