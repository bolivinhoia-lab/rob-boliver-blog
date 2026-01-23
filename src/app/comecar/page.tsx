export default function ComecarPage() {
    return (
        <main style={{ paddingTop: 'var(--nav-height)', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
            <section className="container" style={{ width: '100%' }}>
                <div className="glass" style={{ maxWidth: '600px', margin: '0 auto', padding: '60px', borderRadius: '40px' }}>
                    <h1 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '16px' }}>Comece Agora</h1>
                    <p style={{ textAlign: 'center', color: 'var(--muted)', marginBottom: '40px' }}>
                        Garanta seu acesso gratuito ao meu Guia de Primeiros Passos no Canva e comece a criar designs profissionais hoje.
                    </p>

                    <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Seu Nome</label>
                            <input
                                type="text"
                                placeholder="Como quer ser chamado?"
                                style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.5)' }}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Seu Melhor E-mail</label>
                            <input
                                type="email"
                                placeholder="email@exemplo.com"
                                style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.5)' }}
                            />
                        </div>
                        <button className="btn btn-primary" style={{ padding: '18px', fontSize: '1.1rem', marginTop: '10px' }}>
                            Receber Guia Gratuito
                        </button>
                    </form>

                    <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--muted)', marginTop: '24px' }}>
                        Ao se inscrever, você concorda com nossos termos e política de privacidade.
                    </p>
                </div>
            </section>
        </main>
    );
}
