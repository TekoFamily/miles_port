import profileImg from '../assets/images/profile.png';

export default function About() {
    return (
        <section id="about" className="container">
            <div className="grid" style={{ gridTemplateColumns: '1fr 1.2fr', alignItems: 'center', gap: '60px' }}>
                <div style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: '24px',
                    height: '400px',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <img
                        src={profileImg}
                        alt="Matheus Nóbrega"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </div>
                <div>
                    <h3 style={{ fontSize: '32px', marginBottom: '24px' }}>Foco Total em Resultados Comprovados</h3>
                    <p style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                        Sou Matheus Nóbrega, estrategista digital com formação em Marketing e Ciência da Computação. Unindo psicologia de consumo e análise de dados técnica, desenvolvo funis de venda que realmente convertem.
                    </p>
                    <p style={{ fontSize: '18px', color: 'var(--text-muted)' }}>
                        Minha missão é simplificar a gestão de tráfego para que você possa focar no que faz de melhor: cuidar do seu negócio, enquanto os cliques se transformam em lucro real no seu caixa.
                    </p>
                </div>
            </div>
        </section>
    );
}
