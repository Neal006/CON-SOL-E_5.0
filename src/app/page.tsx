import HeroSection from '@/components/HeroSection';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Highlights Section */}
      <section className={styles.highlights}>
        <div className={styles.highlightsGrid}>
          <div className={styles.highlightCard}>
            <div className={styles.highlightNumber}>4th</div>
            <div className={styles.highlightLabel}>National Rank</div>
            <p className={styles.highlightDesc}>Secured 4th position at the National Level</p>
          </div>
          <div className={styles.highlightCard}>
            <div className={styles.highlightNumber}>6th</div>
            <div className={styles.highlightLabel}>MECA Edition</div>
            <p className={styles.highlightDesc}>6th Mitsubishi Electric Cup Competition</p>
          </div>
          <div className={styles.highlightCard}>
            <div className={styles.highlightNumber}>5.0</div>
            <div className={styles.highlightLabel}>Team Version</div>
            <p className={styles.highlightDesc}>5th iteration of team CON-SOL-E</p>
          </div>
          <div className={styles.highlightCard}>
            <div className={styles.highlightNumber}>NU</div>
            <div className={styles.highlightLabel}>Nirma University</div>
            <p className={styles.highlightDesc}>Proudly representing Nirma University</p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className={styles.mission}>
        <div className={styles.missionContainer}>
          <div className={styles.missionContent}>
            <div className="red-line" />
            <h2>
              Our <span>Mission</span>
            </h2>
            <p>
              CON-SOL-E 5.0 is driven by the passion for industrial automation.
              Our team brings together brilliant minds from Nirma University, working together
              to push the boundaries of what&apos;s possible in factory automation.
            </p>
            <p>
              At the 6th Mitsubishi Electric Cup, we showcased our skills in PLC programming,
              Python-based SCADA systems, HMI design, and 3-axis Gantry System integration — competing against the
              best engineering teams across India.
            </p>
            <Link href="/about" className="btn-primary" style={{ marginTop: '1rem' }}>
              Learn More About Us →
            </Link>
          </div>

          <div className={styles.missionVisual}>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>⚡</div>
              <div>
                <h4>Industrial Automation</h4>
                <p>Expert-level PLC programming and factory automation solutions.</p>
              </div>
            </div>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>🤖</div>
              <div>
                <h4>Computer Vision & Generative AI Integration</h4>
                <p>Seamless Computer Vision & Generative AI solutions for advanced automation.</p>
              </div>
            </div>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>🖥️</div>
              <div>
                <h4>HMI & Python-based SCADA</h4>
                <p>Advanced human-machine interface and supervisory control design.</p>
              </div>
            </div>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>🏆</div>
              <div>
                <h4>Competition Ready</h4>
                <p>Battle-tested solutions proven at the National Level competition.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
