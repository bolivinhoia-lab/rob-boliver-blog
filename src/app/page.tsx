import Hero from "@/components/Hero";
import QuickAccess from "@/components/QuickAccess";

export default function Home() {
    return (
        <main>
            <Hero />
            <QuickAccess />
            <section className="container" style={{ textAlign: 'center', padding: '100px 24px' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>Pronto para elevar seu design?</h2>
                <p style={{ color: 'var(--muted)', marginBottom: '40px', maxWidth: '600px', marginInline: 'auto' }}>
                    Junte-se a milhares de alunos e comece sua jornada no Canva com quem entende do assunto.
                </p>
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                    <a href="/comecar" className="btn btn-primary">Começar Agora</a>
                    <a href="/sobre" className="btn btn-secondary">Saber Mais</a>
                </div>
            </section>
        </main>
    );
}
