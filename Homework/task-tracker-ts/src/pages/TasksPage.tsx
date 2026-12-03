import { useCallback, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTasks, createTask, deleteTask, type ApiTask } from '../api/tasks';
import { useFavorites } from '../context/FavoritesContext';
import { useDebounce } from '../hooks/useDebounce';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import EmptyState from '../components/EmptyState';
import type { TaskFormValues } from '../schemas/taskSchema';

export default function TasksPage() {
    const queryClient = useQueryClient();
    const [searchParams, setSearchParams] = useSearchParams();
    const { favorites } = useFavorites();

    const [search, setSearch] = useState('');
    const [deleteError, setDeleteError] = useState('');
    const debouncedSearch = useDebounce(search, 300);

    const filter = searchParams.get('filter') === 'favorites' ? 'favorites' : 'all';

    const { data, isLoading, isError, error, refetch } = useQuery({
        queryKey: ['tasks'],
        queryFn: getTasks,
    });

    const createMutation = useMutation({
        mutationFn: (values: TaskFormValues) =>
            createTask({
                title: values.title,
                body: values.body,
                userId: values.userId,
                completed: false,
            }),
        onSuccess: (createdTask) => {
            queryClient.setQueryData<ApiTask[]>(['tasks'], (old = []) => [
                { ...createdTask, id: Date.now() },
                ...old,
            ]);
        },
    });

    const deleteMutation = useMutation({
        mutationFn: deleteTask,
        onMutate: async (taskId: number) => {
            setDeleteError('');
            await queryClient.cancelQueries({ queryKey: ['tasks'] });
            const previousTasks = queryClient.getQueryData<ApiTask[]>(['tasks']);

            queryClient.setQueryData<ApiTask[]>(['tasks'], (old = []) =>
                old.filter((t) => t.id !== taskId)
            );

            return { previousTasks };
        },
        onError: (err, _taskId, context) => {
            if (context?.previousTasks) {
                queryClient.setQueryData(['tasks'], context.previousTasks);
            }
            setDeleteError(`Не удалось удалить задачу: ${err.message}`);
        },
    });

    const handleDelete = useCallback(
        (id: number) => {
            deleteMutation.mutate(id);
        },
        [deleteMutation]
    );

    const handleFilterChange = (nextFilter: 'all' | 'favorites') => {
        if (nextFilter === 'favorites') {
            setSearchParams({ filter: 'favorites' });
        } else {
            setSearchParams({});
        }
    };

    const filteredTasks = useMemo(() => {
        if (!data) return [];

        let result = [...data].sort((a, b) => a.id - b.id);

        if (filter === 'favorites') {
            result = result.filter((task) => favorites.includes(task.id));
        }

        const query = debouncedSearch.trim().toLowerCase();
        if (query) {
            result = result.filter((task) =>
                task.title.toLowerCase().includes(query)
            );
        }

        return result;
    }, [data, filter, favorites, debouncedSearch]);

    if (isLoading) return <p>Загрузка задач...</p>;
    if (isError) {
        return (
            <div className="card">
                <p className="error-text" style={{ marginBottom: '12px' }}>
                    Ошибка: {error.message}
                </p>
                <button onClick={() => refetch()}>Повторить</button>
            </div>
        );
    }

    const renderEmptyState = () => {
        if (!data || data.length === 0) {
            return (
                <EmptyState
                    title="Задач пока нет. Создай первую!"
                    hint="Заполните форму выше, чтобы добавить новую задачу в список."
                />
            );
        }
        if (filter === 'favorites' && favorites.length === 0) {
            return (
                <EmptyState
                    title="Ты пока ничего не добавил в избранное"
                    hint="Переключитесь на вкладку «Все» и отметьте нужные задачи."
                />
            );
        }
        return (
            <EmptyState
                title="По вашему запросу ничего не найдено"
                hint="Попробуйте изменить поисковый запрос или сбросить фильтр."
            />
        );
    };

    return (
        <div>
            <h1 style={{ marginTop: 0, fontSize: '22px' }}>Задачи</h1>

            <TaskForm
                onSubmit={async (values) => {
                    await createMutation.mutateAsync(values);
                }}
            />

            <div
                className="card"
                style={{
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                }}
            >
                <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                        type="button"
                        className={filter === 'all' ? 'primary' : ''}
                        onClick={() => handleFilterChange('all')}
                    >
                        Все
                    </button>
                    <button
                        type="button"
                        className={filter === 'favorites' ? 'primary' : ''}
                        onClick={() => handleFilterChange('favorites')}
                    >
                        Избранные ({favorites.length})
                    </button>
                </div>

                <div style={{ flex: 1, minWidth: '220px' }}>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Поиск по названию..."
                    />
                </div>
            </div>

            {deleteError && (
                <p className="error-text" style={{ marginBottom: '12px' }}>
                    {deleteError}
                </p>
            )}

            {filteredTasks.length === 0 ? (
                renderEmptyState()
            ) : (
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {filteredTasks.map((task) => (
                        <TaskCard key={task.id} task={task} onDelete={handleDelete} />
                    ))}
                </ul>
            )}
        </div>
    );
}