export const users = [
    { id: 1, name: 'Анна', email: 'anna@mail.ru', city: 'Москва' },
    { id: 2, name: 'Пётр', email: 'petr@mail.ru', city: 'СПб' },
    { id: 3, name: 'Мария', email: 'maria@mail.ru', city: 'Казань' },
    { id: 4, name: 'Иван', email: 'ivan@mail.ru', city: 'Москва' },
];

export const posts = [
    {
        id: 1,
        title: 'Как работает localStorage в React',
        date: '2026-11-20',
        content: 'localStorage хранит только строки, поэтому объекты и массивы нужно сериализовать через JSON.stringify и читать через ленивую инициализацию useState.',
    },
    {
        id: 2,
        title: 'Основы React Router v6',
        date: '2026-11-25',
        content: 'React Router позволяет строить SPA с полноценной навигацией без перезагрузки страницы с помощью BrowserRouter, Routes, Link и хуков useParams и useSearchParams.',
    },
    {
        id: 3,
        title: 'Защищённые маршруты и редиректы',
        date: '2026-12-01',
        content: 'Компонент Navigate позволяет перенаправлять пользователей со страниц с ограниченным доступом, например из панели администратора.',
    },
];