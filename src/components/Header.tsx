'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import MobileNav from './MobileNav';
import styles from './Header.module.css';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.container}`}>
                <Link href="/" className={styles.logo}>
                    ROB BOLIVER
                </Link>
                <nav className={styles.nav}>
                    <Link href="/blog" className={styles.link}>Blog</Link>
                    <Link href="/ferramentas" className={styles.link}>Ferramentas</Link>
                    <Link href="/cursos" className={styles.link}>Cursos</Link>
                    <Link href="/sobre" className={styles.link}>Sobre</Link>
                    <Link href="/comecar" className="btn btn-primary">Começar Grátis</Link>
                </nav>
                <MobileNav />
            </div>
        </header>
    );
}
