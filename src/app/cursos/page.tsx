import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Cursos e Treinamentos | Rob Boliver",
    description: "Treinamentos completos para dominar o Canva e a Inteligência Artificial.",
};

export default function CursosPage() {
    return (
        <main style={{ paddingTop: 'var(--nav-height)' }}>
            <section className="container" style={{ padding: '100px 24px', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Meus Treinamentos</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--muted)', marginBottom: '60px', maxWidth: '700px', marginInline: 'auto' }}>
                    Escolha o caminho certo para sua evolução profissional. Métodos testados e aprovados por milhares de alunos.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
                    <div className="glass" style={{ padding: '48px', borderRadius: '32px', textAlign: 'left' }}>
                        <span style={{ background: 'var(--accent)', color: 'white', padding: '4px 12px', borderRadius: '100px', fontSize: '0.8rem', fontWeight: '700' }}>BEST SELLER</span>
                        <h2 style={{ marginTop: '16px', fontSize: '2rem' }}>UniCanva</h2>
                        <p style={{ margin: '20px 0 32px', color: 'var(--muted)' }}>O treinamento mais completo do Brasil para quem quer dominar o Canva do zero ao avançado.</p>
                        <button className="btn btn-primary" style={{ width: '100%', padding: '16px' }}>Conhecer o UniCanva</button>
                    </div>

                    <div className="glass" style={{ padding: '48px', borderRadius: '32px', textAlign: 'left' }}>
                        <h2 style={{ fontSize: '2rem' }}>IX - ChatGPT</h2>
                        <p style={{ margin: '20px 0 32px', color: 'var(--muted)' }}>Aprenda a usar a Inteligência Artificial para acelerar sua criação de conteúdo e vendas.</p>
                        <button className="btn btn-secondary" style={{ width: '100%', padding: '16px' }}>Conhecer o IX</button>
                    </div>
                </div>
            </section>
        </main>
    );
}
