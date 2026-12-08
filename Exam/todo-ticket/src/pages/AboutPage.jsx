import { Link } from 'react-router-dom';

function AboutPage() {
    return (
        <section className="page">
            <div className="page__header">
                <h1 className="page__title">О приложении</h1>
            </div>

            <div className="about-card">
                <p>
                    <strong>«Мои задачи»</strong> — учебный планировщик задач на React.
                    Позволяет вести список текущих дел, отмечать выполненные пункты и
                    удалять неактуальные записи.
                </p>
                <p>
                    Архитектура построена на однонаправленном потоке данных: состояние
                    списка хранится в компоненте страницы <code>TaskPage</code>, данные
                    передаются дочерним компонентам через <code>props</code>, а действия
                    пользователя возвращаются наверх через функции-колбэки.
                </p>
                <p>
                    Для переключения между экранами без перезагрузки страницы используется
                    библиотека <code>react-router-dom</code>.
                </p>

                <div className="about-card__footer">
                    <Link to="/" className="btn btn--primary">
                        Перейти к списку задач
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default AboutPage;