import Image from 'next/image';
import Link from 'next/link';
import styles from './HeroSection.module.css';

export default function HeroSection() {
    return (
        <section className={styles.hero} id="hero">
            {/* Background Image */}
            <div className={styles.heroBg}>
                <Image
                    src="/hero-bg1.jpeg"
                    alt="CON-SOL-E 5.0 Team Background"
                    fill
                    priority
                    style={{ objectFit: 'fill', objectPosition: 'center' }}
                />
            </div>

            {/* Dark Overlay */}
            <div className={styles.heroOverlay} />

            {/* Red Glow */}
            <div className={styles.heroRedGlow} />

            {/* Hero Content */}
            <div className={styles.heroContent}>
                <p className={styles.heroSubtitle}>6th Mitsubishi Electric Cup</p>
                <h1 className={styles.heroTitle}>
                    CON-SOL-E <span className={styles.heroTitleAccent}>5.0</span>
                </h1>
                <div className={styles.heroDivider} />
                <p className={styles.heroTagline}>
                    Representing Nirma University at the National Level &bull; Secured 4th Position
                </p>
                <div className={styles.heroCta}>
                    <Link href="/work" className="btn-primary">
                        Explore Our Work →
                    </Link>
                    <Link href="/about" className="btn-outline">
                        Meet The Team
                    </Link>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className={styles.scrollIndicator}>
                <div className={styles.scrollDot} />
                <div className={styles.scrollLine} />
            </div>
        </section>
    );
}
