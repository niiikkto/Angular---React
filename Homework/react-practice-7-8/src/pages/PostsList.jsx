import { Link } from 'react-router-dom';
import { posts } from '../data/mockData';

function PostsList() {
    return (
        <div>
            <h1>Блог</h1>
            {posts.map((post) => (
                <article key={post.id} className="card">
                    <small style={{ color: 'var(--muted-color)' }}>{post.date}</small>
                    <h2 style={{ margin: '6px 0' }}>
                        <Link to={`/posts/${post.id}`} style={{ textDecoration: 'none' }}>
                            {post.title}
                        </Link>
                    </h2>
                    <p style={{ marginBottom: '8px' }}>
                        {post.content.slice(0, 90)}...
                    </p>
                    <Link to={`/posts/${post.id}`}>Читать полностью →</Link>
                </article>
            ))}
        </div>
    );
}

export default PostsList;