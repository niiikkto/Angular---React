import { useEffect, useState } from 'react';

export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            if (saved !== null) {
                return JSON.parse(saved);
            }
            return typeof initialValue === 'function' ? initialValue() : initialValue;
        } catch (error) {
            console.warn(`useLocalStorage: ошибка чтения "${key}"`, error);
            return typeof initialValue === 'function' ? initialValue() : initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.warn(`useLocalStorage: ошибка записи "${key}"`, error);
        }
    }, [key, value]);

    return [value, setValue];
}