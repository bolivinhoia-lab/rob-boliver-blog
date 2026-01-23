import Link from 'next/link';
import styles from '../Blog.module.css';

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;

    // This will be replaced by a Supabase fetch later
    const posts = [
        { title: 'Primeiros passos para faturar', slug: 'primeiros-passos', excerpt: 'Como começar do zero...' },
        { title: 'Melhores integrações de IA', slug: 'melhores-integracoes', excerpt: 'Descubra como ganhar tempo...' }
    ];

    return (
        <main className={styles.main}>
            <header className={styles.header}>
                <div className="container">
                    <Link href="/blog" className={styles.back}>&larr; Voltar para Categorias</Link>
                    <h1 className={styles.title} style={{ textTransform: 'capitalize' }}>
                        {category.replace(/-/g, ' ')}
                    </h1>
                </div>
            </header>

            <section className="container">
                <div className={styles.postGrid}>
                    {posts.map((post) => (
                        <Link href={`/blog/${category}/${post.slug}`} key={post.slug} className={styles.postCard}>
                            <h3>{post.title}</h3>
                            <p>{post.excerpt}</p>
                            <span className={styles.explore}>Ler Artigo &rarr;</span>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
