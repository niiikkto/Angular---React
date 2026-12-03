import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../schemas/forms';

function LoginForm() {
    const [serverSuccess, setServerSuccess] = useState('');

    const {
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors, isValid, isSubmitting },
    } = useForm({
        resolver: zodResolver(loginSchema),
        mode: 'onChange',
        defaultValues: {
            email: '',
            password: '',
        },
    });

    async function onSubmit(data) {
        setServerSuccess('');
        await new Promise((resolve) => setTimeout(resolve, 400));

        if (data.email.toLowerCase() === 'taken@mail.ru') {
            setError('email', {
                type: 'server',
                message: 'Этот email уже используется',
            });
            return;
        }

        setServerSuccess(`Вход выполнен для ${data.email}`);
        reset();
    }

    return (
        <div className="card">
            <h2 style={{ marginTop: 0, fontSize: '18px' }}>Форма входа</h2>
            <p style={{ fontSize: '13px', color: '#71717a', marginTop: 0 }}>
                Для проверки серверной ошибки введите taken@mail.ru
            </p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="field">
                    <label>Email</label>
                    <input type="email" {...register('email')} placeholder="user@example.com" />
                    {errors.email && <p className="error-text">{errors.email.message}</p>}
                </div>

                <div className="field">
                    <label>Пароль</label>
                    <input type="password" {...register('password')} placeholder="Минимум 6 символов" />
                    {errors.password && <p className="error-text">{errors.password.message}</p>}
                </div>

                <button type="submit" className="primary" disabled={!isValid || isSubmitting}>
                    {isSubmitting ? 'Проверка...' : 'Войти'}
                </button>

                {serverSuccess && <p className="success-text">{serverSuccess}</p>}
            </form>
        </div>
    );
}

export default LoginForm;