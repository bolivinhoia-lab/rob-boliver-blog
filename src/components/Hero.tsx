'use client';

import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <span className={styles.badge}>585k+ Inscritos no YouTube</span>
                    <h1 className={styles.title}>
                        Domine o Canva e a <span className={styles.gradient}>Inteligência Artificial</span>
                    </h1>
                    <p className={styles.subtitle}>
                        Aprenda as estratégias que transformam design simples em faturamento real.
                        Conteúdo exclusivo para criadores, negócios e profissionais liberais.
                    </p>
                    <div className={styles.actions}>
                        <Link href="/comecar" className="btn btn-primary btn-large">
                            Começar Grátis
                        </Link>
                        <Link href="/cursos" className="btn btn-secondary btn-large">
                            Ver Cursos
                        </Link>
                    </div>
                </div>
                <div className={styles.visual}>
                    <div className={styles.glassCard}>
                        <div className={styles.cardHeader}>
                            <div className={styles.dot} />
                            <div className={styles.dot} />
                            <div className={styles.dot} />
                        </div>
                        <div className={styles.cardBody}>
                            <img
                                src="/images/hero-visual.png"
                                alt="Canva and AI Visual"
                                className={styles.heroImage}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.backgroundGlow} />
        </section>
    );
}
