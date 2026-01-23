'use client';

import { useState } from 'react';
import styles from './Admin.module.css';

export default function AdminDashboard() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    if (!isLoggedIn) {
        return (
            <main className={styles.loginPage}>
                <div className="glass" style={{ padding: '40px', borderRadius: '24px', width: '100%', maxWidth: '400px' }}>
                    <h2>Admin Login</h2>
                    <form style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <input type="email" placeholder="Email" className={styles.input} />
                        <input type="password" placeholder="Senha" className={styles.input} />
                        <button type="button" onClick={() => setIsLoggedIn(true)} className="btn btn-primary">Entrar</button>
                    </form>
                </div>
            </main>
        );
    }

    return (
        <main className={styles.adminMain}>
            <header className={styles.header}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1>Dashboard Admin</h1>
                    <button className="btn btn-secondary">Sair</button>
                </div>
            </header>

            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.sidebar}>
                        <button className={styles.sideBtn}>Posts</button>
                        <button className={styles.sideBtn}>Categorias</button>
                        <button className={styles.sideBtn}>Configurações</button>
                    </div>
                    <div className={styles.content}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                            <h2>Gerenciar Posts</h2>
                            <a href="/admin/posts/new" className="btn btn-primary">+ Novo Post</a>
                        </div>

                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Título</th>
                                    <th>Categoria</th>
                                    <th>Status</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Primeiros passos no Canva</td>
                                    <td>Ganhar Dinheiro</td>
                                    <td><span className={styles.status}>Publicado</span></td>
                                    <td>
                                        <button className={styles.actionBtn}>Editar</button>
                                        <button className={styles.actionBtn} style={{ color: 'red' }}>Excluir</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    );
}
