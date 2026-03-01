import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: 'About Us | CON-SOL-E 5.0',
    description:
        'Learn about CON-SOL-E 5.0 — the automation team from Nirma University that competed at the 6th Mitsubishi Electric Cup National Level.',
};

export default function AboutPage() {
    return (
        <div className={styles.aboutPage}>
            {/* Page Hero */}
            <section className={styles.pageHero}>
                <div className={styles.pageHeroContent}>
                    <div className="red-line" style={{ margin: '0 auto 1rem' }} />
                    <h1>
                        About <span>Us</span>
                    </h1>
                    <p>
                        Meet the team behind CON-SOL-E 5.0 — our journey, our story, and our passion
                        for industrial automation.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className={styles.story}>
                <div className={styles.storyContainer}>
                    <div className={styles.storyText}>
                        <h2>
                            Our <span>Story</span>
                        </h2>
                        <p>
                            CON-SOL-E 5.0 is the fifth generation of the CON-SOL-E automation team at
                            Nirma University. We came together with a shared passion for automation,
                            industrial systems, and engineering excellence.
                        </p>
                        <p>
                            Selected to represent Nirma University at the prestigious 6th Mitsubishi
                            Electric Cup, we competed against top engineering teams from across India.
                            Through months of rigorous preparation, innovative problem-solving, and
                            unwavering determination, we secured 4th position at the National Level.
                        </p>
                        <div className={styles.storyHighlight}>
                            <p>
                                &ldquo;The journey taught us that engineering is not just about building
                                machines — it&apos;s about building a team that believes in the impossible.&rdquo;
                            </p>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className={styles.timeline}>
                        <div className={styles.timelineItem}>
                            <span>Phase 1</span>
                            <h4>Team Formation</h4>
                            <p>
                                Assembling the brightest minds from Nirma University, bringing together
                                expertise in automation, programming, and mechanical design.
                            </p>
                        </div>
                        <div className={styles.timelineItem}>
                            <span>Phase 2</span>
                            <h4>Training & Preparation</h4>
                            <p>
                                Intensive training on Mitsubishi PLCs, SCADA systems, 3-axis Gantry System
                                programming, and HMI development.
                            </p>
                        </div>
                        <div className={styles.timelineItem}>
                            <span>Phase 3</span>
                            <h4>Regional Rounds</h4>
                            <p>
                                Competing in the regional qualifiers with outstanding performance,
                                earning our spot at the National Level.
                            </p>
                        </div>
                        <div className={styles.timelineItem}>
                            <span>Phase 4</span>
                            <h4>National Finals</h4>
                            <p>
                                Representing Nirma University at the 6th Mitsubishi Electric Cup
                                National Level, securing a proud 4th position.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className={styles.team}>
                <div className={styles.teamContainer}>
                    <div className="red-line" style={{ margin: '0 auto 1rem' }} />
                    <h2 className="section-title">
                        The <span>Team</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto 0' }}>
                        Brilliant minds working together to push the boundaries of automation.
                    </p>

                    <div className={styles.teamGrid}>
                        <div className={styles.teamCard}>
                            <div className={styles.teamAvatar}>👨‍💻</div>
                            <h4>Team Lead</h4>
                            <p>Project Lead & Strategy</p>
                        </div>
                        <div className={styles.teamCard}>
                            <div className={styles.teamAvatar}>⚙️</div>
                            <h4>PLC Programmers</h4>
                            <p>Automation & Control</p>
                        </div>
                        <div className={styles.teamCard}>
                            <div className={styles.teamAvatar}>🖥️</div>
                            <h4>HMI Developer</h4>
                            <p>Interface Design</p>
                        </div>
                        <div className={styles.teamCard}>
                            <div className={styles.teamAvatar}>👁️</div>
                            <h4>Computer Vision Engineer</h4>
                            <p>Defect Detection, Segmentation, Keyhole Calibration &amp; Quality Analytics</p>
                        </div>
                        <div className={styles.teamCard}>
                            <div className={styles.teamAvatar}>📊</div>
                            <h4>SCADA & IoT Engineer</h4>
                            <p>System Integration</p>
                        </div>
                        <div className={styles.teamCard}>
                            <div className={styles.teamAvatar}>🔧</div>
                            <h4>Mechanical Lead</h4>
                            <p>Hardware & Assembly</p>
                        </div>
                        <div className={styles.teamCard}>
                            <div className={styles.teamAvatar}>🔧</div>
                            <h4>GenAI Developer</h4>
                            <p>Built RAG based Chatbot for Predictive Maintainence</p>
                        </div>
                        <div className={styles.teamCard}>
                            <div className={styles.teamAvatar}>🏷️</div>
                            <h4>Data Annotator</h4>
                            <p>Labeling &amp; Data Annotation</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className={styles.values}>
                <div className={styles.valuesContainer}>
                    <div className="red-line" style={{ margin: '0 auto 1rem' }} />
                    <h2 className="section-title">
                        Our <span>Values</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto 0' }}>
                        The principles that drive us forward.
                    </p>

                    <div className={styles.valuesGrid}>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon}>🎯</div>
                            <h4>Precision</h4>
                            <p>
                                Every line of code, every connection, every calibration — we strive for
                                perfection in everything we do.
                            </p>
                        </div>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon}>🤝</div>
                            <h4>Teamwork</h4>
                            <p>
                                No individual can achieve what a united team can. We believe in
                                collaboration and collective strength.
                            </p>
                        </div>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon}>💡</div>
                            <h4>Innovation</h4>
                            <p>
                                We never settle for the conventional. We explore, experiment, and
                                engineer creative solutions.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
