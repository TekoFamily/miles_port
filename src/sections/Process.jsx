export default function Process() {
    const steps = [
        { title: "Diagnóstico", desc: "Análise do cenário atual e definição de KPIs." },
        { title: "Estratégia", desc: "Planejamento de canais, criativos e públicos." },
        { title: "Execução", desc: "Lançamento técnico e fase de aprendizado da IA." },
        { title: "Escala", desc: "Otimização diária e aumento do investimento lucrativo." }
    ];

    return (
        <section id="process" className="bg-secondary" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div className="container">
                <h3 className="text-center mb-8" style={{ fontSize: '32px' }}>Nosso Processo</h3>
                <div className="grid">
                    {steps.map((step, index) => (
                        <div key={index} style={{ textAlign: 'center', padding: '24px' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                backgroundColor: 'var(--primary)',
                                color: 'white',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 16px',
                                fontSize: '24px',
                                fontWeight: '800'
                            }}>
                                {index + 1}
                            </div>
                            <h4>{step.title}</h4>
                            <p style={{ color: 'var(--text-muted)' }}>{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
