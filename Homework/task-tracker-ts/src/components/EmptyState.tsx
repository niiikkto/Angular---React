interface EmptyStateProps {
    title: string;
    hint?: string;
}

export default function EmptyState({ title, hint }: EmptyStateProps) {
    return (
        <div
            className="card"
            style={{
                textAlign: 'center',
                padding: '32px 20px',
                color: '#52525b',
            }}
        >
            <div style={{ fontWeight: 600, fontSize: '16px', color: '#18181b' }}>
                {title}
            </div>
            {hint && (
                <p style={{ margin: '6px 0 0', fontSize: '14px', color: '#71717a' }}>
                    {hint}
                </p>
            )}
        </div>
    );
}