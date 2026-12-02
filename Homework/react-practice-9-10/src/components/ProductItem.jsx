import { memo, useCallback } from 'react';
import { useCartDispatch } from '../context/CartContext';

const ProductItem = memo(function ProductItem({ product }) {
    const dispatch = useCartDispatch();

    const handleAdd = useCallback(() => {
        dispatch({ type: 'ADD_ITEM', payload: product });
    }, [dispatch, product]);

    console.log('render ProductItem:', product.title);

    return (
        <div
            className="card"
            style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '16px',
            }}
        >
            <div>
                <div style={{ fontWeight: 600 }}>{product.title}</div>
                <div style={{ fontSize: '13px', color: 'var(--muted)' }}>
                    {product.category}
                </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontWeight: 600 }}>{product.price} ₽</span>
                <button className="primary" onClick={handleAdd}>
                    В корзину
                </button>
            </div>
        </div>
    );
});

export default ProductItem;