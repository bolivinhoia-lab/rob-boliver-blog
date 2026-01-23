'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import styles from './MobileNav.module.css';

export default function MobileNav() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <div className={styles.mobileNav}>
            <button className={styles.menuButton} onClick={toggleMenu}>
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {isOpen && (
                <div className={styles.overlay} onClick={toggleMenu}>
                    <div className={styles.menu} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.header}>
                            <span className={styles.logo}>ROB BOLIVER</span>
                            <button className={styles.closeButton} onClick={toggleMenu}>
                                <X size={24} />
                            </button>
                        </div>
                        <nav className={styles.links}>
                            <Link href="/blog" onClick={toggleMenu}>Blog</Link>
                            <Link href="/ferramentas" onClick={toggleMenu}>Ferramentas</Link>
                            <Link href="/cursos" onClick={toggleMenu}>Cursos</Link>
                            <Link href="/sobre" onClick={toggleMenu}>Sobre</Link>
                            <Link href="/comecar" className="btn btn-primary" onClick={toggleMenu}>
                                Começar Grátis
                            </Link>
                        </nav>
                    </div>
                </div>
            )}
        </div>
    );
}
