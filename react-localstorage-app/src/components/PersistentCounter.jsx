import { useLocalStorage } from '../hooks/useLocalStorage';

function PersistentCounter() {
    // Значение хранится под ключом 'practice7-counter'
    const [count, setCount] = useLocalStorage('practice7-counter', 0);

    return (
        <section className="card">
            <h2>Счётчик с сохранением</h2>
            <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '12px 0' }}>
                Значение: {count}
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => setCount((prev) => prev - 1)}>-1</button>
                <button onClick={() => setCount((prev) => prev + 1)}>+1</button>
                <button onClick={() => setCount(0)}>Обнулить</button>
            </div>
        </section>
    );
}

export default PersistentCounter;