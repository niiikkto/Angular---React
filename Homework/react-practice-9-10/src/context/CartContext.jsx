import { createContext, useContext, useEffect, useReducer } from 'react';

const CartContext = createContext(null);
const CartDispatchContext = createContext(null);

function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existing = state.find((item) => item.id === action.payload.id);
            if (existing) {
                return state.map((item) =>
                    item.id === action.payload.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...state, { ...action.payload, quantity: 1 }];
        }
        case 'INCREMENT':
            return state.map((item) =>
                item.id === action.payload
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
        case 'DECREMENT':
            return state
                .map((item) =>
                    item.id === action.payload
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0);
        case 'REMOVE_ITEM':
            return state.filter((item) => item.id !== action.payload);
        case 'CLEAR':
            return [];
        default:
            throw new Error(`Unknown action: ${action.type}`);
    }
}

export function CartProvider({ children }) {
    const [items, dispatch] = useReducer(cartReducer, [], () => {
        try {
            const saved = localStorage.getItem('app-cart');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('app-cart', JSON.stringify(items));
        } catch { }
    }, [items]);

    return (
        <CartContext.Provider value={items}>
            <CartDispatchContext.Provider value={dispatch}>
                {children}
            </CartDispatchContext.Provider>
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === null) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
}

export function useCartDispatch() {
    const context = useContext(CartDispatchContext);
    if (context === null) {
        throw new Error('useCartDispatch must be used within CartProvider');
    }
    return context;
}