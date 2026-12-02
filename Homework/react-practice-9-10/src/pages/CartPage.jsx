import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCart, useCartDispatch } from '../context/CartContext';

function CartPage() {
    const items = useCart();
    const dispatch = useCartDispatch();

    const totalPrice = useMemo(
        () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
        [items]
    );

    return (
        <div>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px',
                }}
            >
                <h1 style={{ margin: 0, fontSize: '22px' }}>Корзина</h1>
                {items.length > 0 && (
                    <button
                        className="danger"
                        onClick={() => dispatch({ type: 'CLEAR' })}
                    >
                        Очистить корзину
                    </button>
                )}
            </div>

            {items.length === 0 ? (
                <div className="card">
                    <p style={{ margin: '0 0 12px 0', color: 'var(--muted)' }}>
                        Корзина пуста.
                    </p>
                    <Link to="/">Вернуться в каталог</Link>
                </div>
            ) : (
                <>
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="card"
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '16px',
                            }}
                        >
                            <div>
                                <div style={{ fontWeight: 600 }}>{item.title}</div>
                                <div style={{ fontSize: '13px', color: 'var(--muted)' }}>
                                    {item.price} ₽ за шт.
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <button
                                    onClick={() =>
                                        dispatch({ type: 'DECREMENT', payload: item.id })
                                    }
                                >
                                    -
                                </button>
                                <span style={{ minWidth: '24px', textAlign: 'center' }}>
                                    {item.quantity}
                                </span>
                                <button
                                    onClick={() =>
                                        dispatch({ type: 'INCREMENT', payload: item.id })
                                    }
                                >
                                    +
                                </button>
                                <span
                                    style={{
                                        minWidth: '90px',
                                        textAlign: 'right',
                                        fontWeight: 600,
                                    }}
                                >
                                    {item.price * item.quantity} ₽
                                </span>
                                <button
                                    className="danger"
                                    onClick={() =>
                                        dispatch({ type: 'REMOVE_ITEM', payload: item.id })
                                    }
                                >
                                    Удалить
                                </button>
                            </div>
                        </div>
                    ))}

                    <div
                        className="card"
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontWeight: 600,
                            fontSize: '16px',
                        }}
                    >
                        <span>Итого:</span>
                        <span>{totalPrice} ₽</span>
                    </div>
                </>
            )}
        </div>
    );
}

export default CartPage;