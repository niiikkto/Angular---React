const BASE = 'https://jsonplaceholder.typicode.com';

export interface ApiUser {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
    company: {
        name: string;
    };
    address: {
        city: string;
        street: string;
    };
}

export async function getUsers(): Promise<ApiUser[]> {
    const res = await fetch(`${BASE}/users`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json() as Promise<ApiUser[]>;
}

export async function getUser(id: string): Promise<ApiUser> {
    const res = await fetch(`${BASE}/users/${id}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json() as Promise<ApiUser>;
}