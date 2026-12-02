import { useMemo, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { usePrevious } from '../hooks/usePrevious';
import ProductItem from '../components/ProductItem';

const PRODUCTS = [
    { id: 1, title: 'Клавиатура Keychron K2', category: 'Периферия', price: 8900 },
    { id: 2, title: 'Мышь Logitech MX Master 3S', category: 'Периферия', price: 9500 },
    { id: 3, title: 'Монитор Dell UltraSharp 27"', category: 'Мониторы', price: 34000 },
    { id: 4, title: 'Наушники Sony WH-1000XM5', category: 'Аудио', price: 29900 },
    { id: 5, title: 'Веб-камера Logitech C920', category: 'Периферия', price: 6400 },
    { id: 6, title: 'Микрофон HyperX QuadCast', category: 'Аудио', price: 11200 },
];

function ShopPage() {
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search, 500);
    const previousSearch = usePrevious(debouncedSearch);

    const isTyping = search !== debouncedSearch;

    const filteredProducts = useMemo(() => {
        const query = debouncedSearch.trim().toLowerCase();
        if (!query) return PRODUCTS;
        return PRODUCTS.filter(
            (item) =>
                item.title.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query)
        );
    }, [debouncedSearch]);

    return (
        <div>
            <h1 style={{ marginTop: 0, fontSize: '22px' }}>Каталог товаров</h1>

            <div className="card">
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Поиск по названию или категории..."
                        style={{ flex: 1 }}
                    />
                    {search && (
                        <button onClick={() => setSearch('')}>Очистить</button>
                    )}
                </div>

                <div
                    style={{
                        marginTop: '8px',
                        fontSize: '13px',
                        color: 'var(--muted)',
                        minHeight: '20px',
                        display: 'flex',
                        justifyContent: 'space-between',
                    }}
                >
                    <span>{isTyping ? 'печатает...' : ''}</span>
                    {previousSearch && (
                        <span>Предыдущий запрос: {previousSearch}</span>
                    )}
                </div>
            </div>

            {filteredProducts.length === 0 ? (
                <p style={{ color: 'var(--muted)' }}>Ничего не найдено.</p>
            ) : (
                filteredProducts.map((product) => (
                    <ProductItem key={product.id} product={product} />
                ))
            )}
        </div>
    );
}

export default ShopPage;