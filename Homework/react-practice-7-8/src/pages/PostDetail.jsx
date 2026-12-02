import { Link, useParams, useNavigate } from 'react-router-dom';
import { posts } from '../data/mockData';

function PostDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const post = posts.find((p) => p.id === Number(id));

    if (!post) {
        return (
            <div className="card">
                <h1>Статья не найдена</h1>
                <button onClick={() => navigate('/posts')}>← Вернуться к списку постов</button>
            </div>
        );
    }

    return (
        <article className="card">
            <small style={{ color: 'var(--muted-color)' }}>{post.date}</small>
            <h1 style={{ marginTop: '8px' }}>{post.title}</h1>
            <p style={{ lineHeight: 1.6 }}>{post.content}</p>
            <div style={{ marginTop: '20px' }}>
                <Link to="/posts">← Все статьи</Link>
            </div>
        </article>
    );
}

export default PostDetail;