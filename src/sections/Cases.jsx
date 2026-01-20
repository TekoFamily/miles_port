import cases from "../data/cases"

export default function Cases() {
    return (
        <section id="cases" className="container">
            <h3 className="text-center mb-8" style={{ fontSize: '32px' }}>Resultados que Geram Impacto</h3>

            <div className="cases-list">
                {cases.map(item => (
                    <div className="case-item" key={item.client}>
                        <h4 style={{ fontSize: '24px', marginBottom: '8px' }}>{item.client}</h4>
                        <p style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '24px' }}>{item.goal}</p>

                        <div className="metrics">
                            <div className="metric-item">
                                <span className="metric-label">ROAS</span>
                                <span className="metric-value">{item.roas}</span>
                            </div>
                            <div className="metric-item">
                                <span className="metric-label">CPL</span>
                                <span className="metric-value">{item.cpl}</span>
                            </div>
                            <div className="metric-item">
                                <span className="metric-label">CPA</span>
                                <span className="metric-value">{item.cpa}</span>
                            </div>
                        </div>

                        <p style={{ marginTop: '24px', fontStyle: 'italic' }}>{item.description}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
