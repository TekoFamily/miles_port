import Button from '../components/ui/Button';

/**
 * SEÇÃO DE CONTATO
 * Configure aqui o link final para onde você quer que o cliente vá.
 */
export default function Contact() {
    return (
        <section id="contact" className="container text-center">
            <h3 style={{ fontSize: '40px', marginBottom: '16px' }}>Pronto para escalar seu negócio?</h3>

            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
                Vamos conversar sobre como podemos aplicar essas estratégias no seu projeto e gerar resultados reais.
            </p>

            {/* Configure seu número aqui: Ex: https://wa.me/5511999999999 */}
            <a href="https://wa.me/seunumerosaqui" target="_blank" rel="noopener noreferrer">
                <Button variant="primary" style={{ padding: '16px 48px', fontSize: '1.1rem' }}>
                    Iniciar Consultoria Gratuita
                </Button>
            </a>
        </section>
    );
}
