import { useQuery } from '@tanstack/react-query';
import { getPostById } from '../api/posts';

function PostDetailModal({ postId, onClose }) {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['posts', 'detail', postId],
        queryFn: () => getPostById(postId),
        enabled: Boolean(postId),
    });

    if (!postId) return null;

    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0, 0, 0, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px',
                zIndex: 50,
            }}
            onClick={onClose}
        >
            <div
                className="card"
                style={{ maxWidth: '540px', width: '100%', margin: 0 }}
                onClick={(e) => e.stopPropagation()}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '12px',
                    }}
                >
                    <span style={{ fontSize: '13px', color: '#71717a' }}>
                        Публикация #{postId}
                    </span>
                    <button onClick={onClose}>Закрыть</button>
                </div>

                {isLoading && <p>Загрузка содержимого...</p>}
                {isError && <p className="error-text">{error.message}</p>}

                {data && (
                    <div>
                        <h3 style={{ marginTop: 0, fontSize: '18px' }}>{data.title}</h3>
                        <p style={{ color: '#3f3f46', marginBottom: '12px' }}>{data.body}</p>
                        <div style={{ fontSize: '13px', color: '#71717a' }}>
                            Автор: пользователь #{data.userId}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default PostDetailModal;