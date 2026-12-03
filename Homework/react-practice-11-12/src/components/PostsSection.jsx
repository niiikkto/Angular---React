import { useState } from 'react';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deletePost, getPostsPage } from '../api/posts';
import PostDetailModal from './PostDetailModal';

function PostsSection() {
    const [page, setPage] = useState(1);
    const [selectedPostId, setSelectedPostId] = useState(null);
    const [actionError, setActionError] = useState('');

    const queryClient = useQueryClient();
    const queryKey = ['posts', 'list', page];

    const { data, isLoading, isError, error, isFetching } = useQuery({
        queryKey,
        queryFn: () => getPostsPage(page, 5),
        placeholderData: keepPreviousData,
    });

    const deleteMutation = useMutation({
        mutationFn: deletePost,
        onMutate: async (postId) => {
            setActionError('');
            await queryClient.cancelQueries({ queryKey });

            const previousData = queryClient.getQueryData(queryKey);

            queryClient.setQueryData(queryKey, (old) => {
                if (!old) return old;
                return {
                    ...old,
                    items: old.items.filter((post) => post.id !== postId),
                };
            });

            return { previousData };
        },
        onError: (err, _postId, context) => {
            if (context?.previousData) {
                queryClient.setQueryData(queryKey, context.previousData);
            }
            setActionError(`Ошибка удаления: ${err.message}`);
        },
    });

    return (
        <div>
            <div className="card">
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '16px',
                    }}
                >
                    <h2 style={{ margin: 0, fontSize: '18px' }}>Список публикаций</h2>
                    <span style={{ fontSize: '13px', color: '#71717a' }}>
                        {isFetching ? 'Обновление...' : `Страница ${page} из ${data?.totalPages || 1}`}
                    </span>
                </div>

                {actionError && (
                    <p className="error-text" style={{ marginBottom: '12px' }}>
                        {actionError}
                    </p>
                )}

                {isLoading && <p>Загрузка публикаций...</p>}
                {isError && <p className="error-text">{error.message}</p>}

                {data && (
                    <div>
                        {data.items.length === 0 ? (
                            <p style={{ color: '#71717a' }}>На этой странице записей больше нет.</p>
                        ) : (
                            data.items.map((post) => (
                                <div
                                    key={post.id}
                                    style={{
                                        padding: '12px 0',
                                        borderBottom: '1px solid #e4e4e7',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'flex-start',
                                        gap: '16px',
                                    }}
                                >
                                    <div style={{ flex: 1 }}>
                                        <div
                                            onClick={() => setSelectedPostId(post.id)}
                                            style={{
                                                fontWeight: 600,
                                                cursor: 'pointer',
                                                color: '#2563eb',
                                                marginBottom: '4px',
                                            }}
                                        >
                                            {post.id}. {post.title}
                                        </div>
                                        <div style={{ fontSize: '13px', color: '#52525b' }}>
                                            {post.body.slice(0, 100)}...
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                                        <button onClick={() => setSelectedPostId(post.id)}>
                                            Открыть
                                        </button>
                                        <button
                                            className="danger"
                                            onClick={() => deleteMutation.mutate(post.id)}
                                        >
                                            Удалить
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}

                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginTop: '16px',
                            }}
                        >
                            <button
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={page === 1}
                            >
                                Назад
                            </button>

                            <span style={{ fontSize: '14px' }}>Страница {page}</span>

                            <button
                                onClick={() => setPage((p) => p + 1)}
                                disabled={page >= data.totalPages}
                            >
                                Вперёд
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <PostDetailModal
                postId={selectedPostId}
                onClose={() => setSelectedPostId(null)}
            />
        </div>
    );
}

export default PostsSection;