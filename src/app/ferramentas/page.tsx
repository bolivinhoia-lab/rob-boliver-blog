import { Metadata } from "next";
import styles from '../app/blog/Blog.module.css'; // Reusing some layout styles

export const metadata: Metadata = {
    title: "Ferramentas Recomendadas | Rob Boliver",
    description: "As melhores ferramentas de design e IA recomendadas por Rob Boliver.",
};

export default function FerramentasPage() {
    return (
        <main style={{ paddingTop: 'var(--nav-height)' }}>
            <header style={{ padding: '80px 0', textAlign: 'center', background: 'var(--muted-light)' }}>
                <div className="container">
                    <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>Ferramentas Recomendadas</h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--muted)' }}>As melhores soluções para seu fluxo de trabalho visual.</p>
                </div>
            </header>

            <section className="container" style={{ padding: '80px 24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
                    {['Canva Pro', 'ChatGPT Plus', 'InVideo AI', 'ElevenLabs'].map((tool) => (
                        <div key={tool} className="glass" style={{ padding: '32px', borderRadius: '24px' }}>
                            <h3 style={{ marginBottom: '12px' }}>{tool}</h3>
                            <p style={{ color: 'var(--muted)', marginBottom: '24px' }}>Descrição breve da ferramenta e como ela ajuda seu negócio.</p>
                            <a href="#" className="btn btn-primary" style={{ width: '100%' }}>Acessar agora</a>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
