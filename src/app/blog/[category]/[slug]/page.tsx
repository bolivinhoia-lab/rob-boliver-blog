import Link from 'next/link';
import styles from '../../Blog.module.css';

export default async function PostPage({ params }: { params: Promise<{ category: string, slug: string }> }) {
    const { category, slug } = await params;

    // Mock post data - will be Supabase later
    const post = {
        title: 'Como Ganhar Dinheiro com Canva em 2024',
        content: 'Este é um guia completo sobre como você pode transformar suas habilidades de design em um negócio lucrativo...',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
        date: '22 de Janeiro, 2024'
    };

    return (
        <main className={styles.main}>
            <article className="container">
                <header className={styles.postHeader}>
                    <Link href={`/blog/${category}`} className={styles.back}>&larr; Voltar para {category.replace(/-/g, ' ')}</Link>
                    <p className={styles.date}>{post.date}</p>
                    <h1 className={styles.postTitle}>{post.title}</h1>
                </header>

                {post.videoUrl && (
                    <div className={styles.videoWrapper}>
                        <iframe
                            src={post.videoUrl}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                )}

                <div className={styles.postContent}>
                    <p>{post.content}</p>
                    {/* Rich text content would go here */}
                </div>

                <section className={styles.ctaBox}>
                    <h3>Quer aprender mais?</h3>
                    <p>Conheça meu treinamento completo e domine o Canva em tempo recorde.</p>
                    <Link href="/cursos" className="btn btn-primary">Ver Cursos</Link>
                </section>
            </article>
        </main>
    );
}
