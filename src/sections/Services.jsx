import services from "../data/services"
import Card from "../components/ui/Card"

export default function Services() {
    return (
        <section id="services" className="container">
            <h3 className="text-center mb-8" style={{ fontSize: '32px' }}>Nossos Serviços</h3>
            <div className="grid">
                {services.map(service => (
                    <Card key={service.title}>
                        <div style={{ fontSize: '40px', marginBottom: '16px' }}>{service.icon}</div>
                        <h4 style={{ marginBottom: '12px' }}>{service.title}</h4>
                        <p style={{ color: 'var(--text-muted)' }}>{service.description}</p>
                    </Card>
                ))}
            </div>
        </section>
    )
}
