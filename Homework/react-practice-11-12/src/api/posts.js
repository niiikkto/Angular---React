const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function getPostsPage(page = 1, limit = 5) {
    const response = await fetch(`${BASE_URL}/posts?_page=${page}&_limit=${limit}`);
    if (!response.ok) {
        throw new Error(`Ошибка загрузки списка: ${response.status}`);
    }
    const totalCount = Number(response.headers.get('x-total-count')) || 100;
    const items = await response.json();
    return {
        items,
        totalPages: Math.ceil(totalCount / limit),
    };
}

export async function getPostById(id) {
    const response = await fetch(`${BASE_URL}/posts/${id}`);
    if (!response.ok) {
        throw new Error(`Ошибка загрузки статьи: ${response.status}`);
    }
    return response.json();
}

export async function deletePost(id) {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) {
        throw new Error(`Не удалось удалить запись: ${response.status}`);
    }
    return id;
}