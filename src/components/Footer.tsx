import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerRedLine} />
            <div className={styles.footerContainer}>
                <div className={styles.footerContent}>
                    {/* Brand */}
                    <div className={styles.footerBrand}>
                        <h3>
                            CON-SOL-E <span>5.0</span>
                        </h3>
                        <p>
                            A passionate automation team from Nirma University that represented our institution
                            at the 6th Mitsubishi Electric Cup National Level and secured 4th position.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className={styles.footerHeading}>Quick Links</h4>
                        <div className={styles.footerLinks}>
                            <Link href="/">→ Home</Link>
                            <Link href="/about">→ About Us</Link>
                            <Link href="/work">→ Our Work</Link>
                        </div>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className={styles.footerHeading}>Connect</h4>
                        <div className={styles.footerLinks}>
                            <a href="mailto:consolenirma@gmail.com">✉ consolenirma@gmail.com</a>
                        </div>
                    </div>
                </div>

                <div className={styles.footerDivider} />

                <div className={styles.footerBottom}>
                    <p className={styles.footerCopyright}>
                        © 2026 <span>CON-SOL-E 5.0</span> — Nirma University. All
                        rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
