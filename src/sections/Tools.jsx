import tools from '../data/tools';

export default function Tools() {
    return (
        <section id="tools" className="container text-center">
            <h3 className="mb-8" style={{ fontSize: '32px' }}>Ferramentas & Tecnologias</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
                {tools.map(tool => (
                    <span key={tool.name} style={{
                        padding: '8px 24px',
                        border: '1px solid var(--border)',
                        borderRadius: '100px',
                        fontSize: '0.9rem',
                        fontWeight: '600'
                    }}>
                        {tool.name}
                    </span>
                ))}
            </div>
        </section>
    );
}
