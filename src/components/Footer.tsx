import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.info}>
                        <h3 className={styles.logo}>ROB BOLIVER</h3>
                        <p className={styles.description}>
                            Transformando sua criatividade em negócios lucrativos com Canva e IA.
                        </p>
                    </div>
                    <div className={styles.links}>
                        <h4>Navegação</h4>
                        <Link href="/blog">Blog</Link>
                        <Link href="/ferramentas">Ferramentas</Link>
                        <Link href="/cursos">Cursos</Link>
                        <Link href="/sobre">Sobre</Link>
                        <Link href="/admin">DASHBOARD</Link>
                    </div>
                    <div className={styles.links}>
                        <h4>Conteúdo</h4>
                        <Link href="/blog/ganhar-dinheiro-com-canva">Ganhar Dinheiro</Link>
                        <Link href="/blog/canva-inteligencia-artificial">Canva com IA</Link>
                        <Link href="/blog/canva-para-negocios">Para Negócios</Link>
                    </div>
                    <div className={styles.social}>
                        <h4>Siga-me</h4>
                        <div className={styles.socialLinks}>
                            <a href="https://youtube.com/@robboliver" target="_blank" rel="noopener noreferrer">YouTube</a>
                            <a href="https://instagram.com/robboliver" target="_blank" rel="noopener noreferrer">Instagram</a>
                        </div>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <p>&copy; {currentYear} Rob Boliver. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
