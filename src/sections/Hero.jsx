import Button from '../components/ui/Button';

/**
 * SEÇÃO HERO (A PRIMEIRA DOBRA)
 * É a parte mais importante. Edite seu nome e slogan aqui.
 */
export default function Hero() {
    return (
        <section className="hero animate-fade-in">
            <div className="container">
                {/* Seu Nome */}
                <h1>Matheus Nóbrega</h1>

                {/* Sua Especialidade */}
                <h2>Gestor de Tráfego & Social Media</h2>

                {/* Sua Proposta de Valor */}
                <p>Transformo cliques em clientes com anúncios estratégicos e análise de performance orientada a dados.</p>

                <div className="hero-actions">
                    {/* Link do seu WhatsApp */}
                    <a href="https://wa.me/seunumerosaqui" target="_blank" rel="noopener noreferrer">
                        <Button variant="primary">Falar no WhatsApp</Button>
                    </a>

                    <a href="#cases">
                        <Button variant="outline">Ver cases</Button>
                    </a>
                </div>
            </div>
        </section>
    );
}
