import Link from 'next/link';
import { Rocket, GraduationCap, PenTool, Zap } from 'lucide-react';
import styles from './QuickAccess.module.css';

const items = [
    {
        title: 'Ganhar Dinheiro',
        desc: 'Métodos validados para lucrar com design.',
        icon: Rocket,
        link: '/blog/ganhar-dinheiro-com-canva',
        color: '#3b82f6'
    },
    {
        title: 'Canva com IA',
        desc: 'Automação e ferramentas inteligentes.',
        icon: Zap,
        link: '/blog/canva-inteligencia-artificial',
        color: '#8b5cf6'
    },
    {
        title: 'Cursos Elite',
        desc: 'Treinamentos completos do zero ao avançado.',
        icon: GraduationCap,
        link: '/cursos',
        color: '#f59e0b'
    },
    {
        title: 'Ferramentas',
        desc: 'As melhores indicações para o seu dia a dia.',
        icon: PenTool,
        link: '/ferramentas',
        color: '#10b981'
    }
];

export default function QuickAccess() {
    return (
        <section className={styles.section}>
            <div className="container">
                <h2 className={styles.title}>Acessos Rápidos</h2>
                <div className={styles.grid}>
                    {items.map((item, index) => (
                        <Link href={item.link} key={index} className={styles.card}>
                            <div className={styles.iconWrapper} style={{ backgroundColor: `${item.color}15`, color: item.color }}>
                                <item.icon size={28} />
                            </div>
                            <h3 className={styles.cardTitle}>{item.title}</h3>
                            <p className={styles.cardDesc}>{item.desc}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
