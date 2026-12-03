import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    taskSchema,
    defaultTaskValues,
    type TaskFormValues,
} from '../schemas/taskSchema';

interface TaskFormProps {
    onSubmit: (data: TaskFormValues) => Promise<void>;
}

export default function TaskForm({ onSubmit }: TaskFormProps) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting, isValid },
    } = useForm<TaskFormValues>({
        resolver: zodResolver(taskSchema),
        mode: 'onChange',
        defaultValues: defaultTaskValues,
    });

    async function handleFormSubmit(data: TaskFormValues) {
        await onSubmit(data);
        reset();
    }

    return (
        <form
            onSubmit={handleSubmit(handleFormSubmit)}
            noValidate
            className="card"
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
        >
            <h2 style={{ margin: 0, fontSize: '16px' }}>Новая задача</h2>

            <div>
                <input {...register('title')} placeholder="Заголовок задачи" />
                {errors.title && <p className="error-text">{errors.title.message}</p>}
            </div>

            <div>
                <textarea {...register('body')} placeholder="Описание задачи" rows={3} />
                {errors.body && <p className="error-text">{errors.body.message}</p>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                    <input
                        type="number"
                        {...register('userId')}
                        placeholder="ID автора"
                    />
                    {errors.userId && <p className="error-text">{errors.userId.message}</p>}
                </div>

                <div>
                    <select {...register('priority')}>
                        <option value="low">Низкий приоритет</option>
                        <option value="medium">Средний приоритет</option>
                        <option value="high">Высокий приоритет</option>
                    </select>
                </div>
            </div>

            <div>
                <button
                    type="submit"
                    className="primary"
                    disabled={!isValid || isSubmitting}
                >
                    {isSubmitting ? 'Создание...' : 'Создать задачу'}
                </button>
            </div>
        </form>
    );
}