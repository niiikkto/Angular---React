import { Link, useSearchParams } from 'react-router-dom';
import { users } from '../data/mockData';

function UsersList() {
    // Задание 8: работа с query-параметрами URL (?city=Москва)
    const [searchParams, setSearchParams] = useSearchParams();
    const selectedCity = searchParams.get('city') || '';

    // Получаем список уникальных городов из массива
    const cities = [...new Set(users.map((u) => u.city))];

    // Фильтруем пользователей, если город выбран
    const filteredUsers = selectedCity
        ? users.filter((u) => u.city === selectedCity)
        : users;

    function handleCityFilter(city) {
        if (city) {
            setSearchParams({ city });
        } else {
            setSearchParams({}); // очищаем query-параметр
        }
    }

    return (
        <div>
            <h1>Пользователи</h1>

            {/* Кнопки фильтрации по городу */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <button
                    onClick={() => handleCityFilter('')}
                    style={{
                        fontWeight: selectedCity === '' ? 'bold' : 'normal',
                        borderColor: selectedCity === '' ? 'var(--accent-color)' : 'var(--border-color)',
                    }}
                >
                    Все города
                </button>
                {cities.map((city) => (
                    <button
                        key={city}
                        onClick={() => handleCityFilter(city)}
                        style={{
                            fontWeight: selectedCity === city ? 'bold' : 'normal',
                            borderColor: selectedCity === city ? 'var(--accent-color)' : 'var(--border-color)',
                        }}
                    >
                        {city}
                    </button>
                ))}
            </div>

            <div className="card">
                <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: 2 }}>
                    {filteredUsers.map((user) => (
                        <li key={user.id}>
                            <Link to={`/users/${user.id}`}>{user.name}</Link> — {user.city}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default UsersList;