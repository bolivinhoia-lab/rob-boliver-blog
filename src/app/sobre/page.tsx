import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sobre Rob Boliver | Autoridade em Canva e IA",
    description: "Conheça a trajetória de Rob Boliver, criador com mais de 585k inscritos no YouTube e mentor de designers.",
};

export default function SobrePage() {
    return (
        <main style={{ paddingTop: 'var(--nav-height)' }}>
            <section className="container" style={{ padding: '100px 24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1.2fr', gap: '80px', alignItems: 'center' }}>
                    <div>
                        <div style={{ width: '100%', aspectRatio: '1/1', background: 'var(--muted-light)', borderRadius: '40px', overflow: 'hidden' }}>
                            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)' }}>
                                Rob Boliver Photo
                            </div>
                        </div>
                    </div>
                    <div>
                        <span style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '1rem' }}>SOBRE MIM</span>
                        <h1 style={{ fontSize: '3.5rem', margin: '16px 0 24px' }}>Rob Boliver</h1>
                        <p style={{ fontSize: '1.2rem', color: 'var(--muted)', marginBottom: '24px' }}>
                            Com mais de 585 mil inscritos no YouTube, minha missão é democratizar o design visual e ajudar profissionais a escalarem seus negócios através de ferramentas poderosas como Canva e Inteligência Artificial.
                        </p>
                        <p style={{ fontSize: '1.1rem', color: 'var(--muted)', marginBottom: '40px' }}>
                            Minha trajetória começou com a vontade de simplificar o que parecia complexo. Hoje, meus treinamentos formam designers e empreendedores que buscam independência e excelência.
                        </p>
                        <div style={{ display: 'flex', gap: '40px' }}>
                            <div>
                                <h3 style={{ fontSize: '2rem' }}>585k+</h3>
                                <p style={{ color: 'var(--muted)' }}>Inscritos</p>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '2rem' }}>10k+</h3>
                                <p style={{ color: 'var(--muted)' }}>Alunos</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
