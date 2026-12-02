import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem('app-user');
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    const login = useCallback((username) => {
        const userData = { name: username.trim() };
        setUser(userData);
        try {
            localStorage.setItem('app-user', JSON.stringify(userData));
        } catch { }
    }, []);

    const logout = useCallback(() => {
        setUser(null);
        try {
            localStorage.removeItem('app-user');
        } catch { }
    }, []);

    const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}