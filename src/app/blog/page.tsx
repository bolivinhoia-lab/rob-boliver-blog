import { Metadata } from "next";
import Link from 'next/link';
import styles from './Blog.module.css';

export const metadata: Metadata = {
    title: "Blog | Rob Boliver - Design, Canva e IA",
    description: "Aprenda as estratégias que transformam design simples em faturamento real com dicas de Canva e IA.",
};

const categories = [
    { id: 'ganhar-dinheiro-com-canva', name: 'Ganhar Dinheiro com Canva', description: 'Transforme designs em renda extra.' },
    { id: 'canva-inteligencia-artificial', name: 'Canva com IA', description: 'Automação e produtividade.' },
    { id: 'canva-para-negocios', name: 'Canva para Negócios', description: 'Branding e marketing prático.' },
    { id: 'canva-para-criadores', name: 'Canva para Criadores', description: 'YouTube e Redes Sociais.' },
    { id: 'problemas-no-canva', name: 'Resolver Problemas', description: 'Dicas técnicas e performance.' }
];

export default function BlogPage() {
    return (
        <main className={styles.main}>
            <header className={styles.header}>
                <div className="container">
                    <h1 className={styles.title}>Blog do Rob Boliver</h1>
                    <p className={styles.subtitle}>Tudo o que você precisa para dominar o design visual hoje.</p>
                </div>
            </header>

            <section className="container">
                <div className={styles.categoryGrid}>
                    {categories.map((cat) => (
                        <Link href={`/blog/${cat.id}`} key={cat.id} className={styles.categoryCard}>
                            <h3>{cat.name}</h3>
                            <p>{cat.description}</p>
                            <span className={styles.explore}>Explorar &rarr;</span>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
