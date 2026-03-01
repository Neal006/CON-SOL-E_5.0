import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: 'Our Work | CON-SOL-E 5.0',
    description:
        'Explore the projects, technical skills, and achievements of CON-SOL-E 5.0 at the 6th Mitsubishi Electric Cup.',
};

export default function WorkPage() {
    return (
        <div className={styles.workPage}>
            {/* Page Hero */}
            <section className={styles.pageHero}>
                <div className={styles.pageHeroContent}>
                    <div className="red-line" style={{ margin: '0 auto 1rem' }} />
                    <h1>
                        Our <span>Work</span>
                    </h1>
                    <p>
                        From PLC programming to 3-axis Gantry System integration — explore the technical
                        projects we built for the 6th Mitsubishi Electric Cup.
                    </p>
                </div>
            </section>

            {/* Projects */}
            <section className={styles.projects}>
                <div className={styles.projectsContainer}>
                    <div className="red-line" />
                    <h2 className="section-title">
                        Featured <span>Projects</span>
                    </h2>
                    <p className="section-subtitle">
                        Key systems and solutions we designed and implemented for the competition.
                    </p>

                    <div className={styles.projectsGrid}>
                        {/* Project 1 */}
                        <div className={styles.projectCard}>
                            <div className={styles.projectImage}>🏭</div>
                            <div className={styles.projectContent}>
                                <span className={styles.projectTag}>Automation</span>
                                <h3>3-axis Gantry System Movement using Mitsubishi PLC</h3>
                                <p>
                                    Designed & Programmed a complete factory automation solution using Mitsubishi
                                    PLCs with ladder logic.
                                </p>
                                <div className={styles.memberTags}>
                                    <a href="https://www.linkedin.com/in/kavya-dhamsania-0168a827b/" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>👤 Kavya Dhamsania</a>
                                    <a href="https://www.linkedin.com/in/ashutosh-dash-01b33a27b/" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>👤 Ashutosh Dash</a>
                                    <a href="https://www.linkedin.com/in/vraj-shah-015a8b27b/" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>👤 Vraj Shah</a>
                                </div>
                            </div>
                        </div>

                        {/* Project - Mechanical & Electrical */}
                        <div className={styles.projectCard}>
                            <div className={styles.projectImage}>🏭</div>
                            <div className={styles.projectContent}>
                                <span className={styles.projectTag}>Design </span>
                                <span className={styles.projectTag}>Assembly</span>
                                <h3>Mechanical & Electrical Design and Assembly</h3>
                                <p>
                                    Designed and assembled a 3-axis gantry system with the Control Panel.
                                </p>
                                <div className={styles.memberTags}>
                                    <a href="https://www.linkedin.com/in/yeshav-shah-01b15a27b/" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>👤 Yeshav Shah</a>
                                    <a href="https://www.linkedin.com/in/uday-vora-01b1a327b/" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>👤 Uday Vora</a>
                                    <a href="https://www.linkedin.com/in/satyam-jha-01b1a327b/" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>👤 Satyam Jha</a>
                                    <a href="https://www.linkedin.com/in/satyam-jha-01b1a327b/" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>👤 Shyam Sojitra</a>
                                </div>
                            </div>
                        </div>

                        {/* Project 2 */}
                        <div className={styles.projectCard}>
                            <div className={styles.projectImage}>🖥️</div>
                            <div className={styles.projectContent}>
                                <span className={styles.projectTag}>Interface</span>
                                <h3>HMI & Python-based SCADA Development</h3>
                                <p>
                                    Created intuitive human-machine interfaces and SCADA dashboards for
                                    real-time process monitoring, control, and data visualization.
                                </p>
                                <div className={styles.memberTags}>
                                    <a href="https://www.linkedin.com/in/dhruv-rahangdale-01b1a327b/" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>👤 Dhruv Rahangdale</a>
                                    <a href="https://www.linkedin.com/in/mitansh-patel-01b1a327b/" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>👤 Mitansh Patel</a>
                                </div>
                            </div>
                        </div>

                        <div className={styles.projectCard}>
                            <div className={styles.projectImage}>👁️</div>
                            <div className={styles.projectContent}>
                                <span className={styles.projectTag}>Computer Vision</span>
                                <h3>Computer Vision System</h3>
                                <p>
                                    DINOv2-powered paint defect detection &amp; segmentation on car doors using a Dense-FPN UNet decoder, with Sobel/Canny-based hybrid hole calibration and quality analytics.
                                </p>
                                <div className={styles.memberTags}>
                                    <a href="https://www.linkedin.com/in/neal-daftary-45743731a/" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>👤 Neal Daftary</a>
                                    <a href="https://github.com/Neal006/CON-SOL-E_VISION_SYSTEM" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>📂 Computer Vision System</a>
                                </div>
                            </div>
                        </div>
                        <div className={styles.projectCard}>
                            <div className={styles.projectImage}>🧠</div>
                            <div className={styles.projectContent}>
                                <span className={styles.projectTag}>GenAI</span>
                                <h3>RAG-based Chabot for Predictive Maintenance</h3>
                                <p>
                                    Developed a RAG-based chatbot for predictive maintenance, with a custom knowledge base for maintenance procedures and troubleshooting.
                                </p>
                                <div className={styles.memberTags}>
                                    <a href="https://www.linkedin.com/in/priyanshu-doshi-21a54230a/" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>👤 Priyanshu Doshi</a>
                                    <a href="github link" target="_blank" rel="noopener noreferrer" className={styles.memberTag}>📂 RAG-based Chabot for Predictive Maintenance</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technical Skills */}
            <section className={styles.skills}>
                <div className={styles.skillsContainer}>
                    <div className="red-line" style={{ margin: '0 auto 1rem' }} />
                    <h2 className="section-title">
                        Technical <span>Skills</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto 0' }}>
                        The core competencies that powered our competition performance.
                    </p>

                    <div className={styles.skillsGrid}>
                        <div className={styles.skillCard}>
                            <div className={styles.skillIcon}>⚙️</div>
                            <h4>PLC Programming</h4>
                            <p>Mitsubishi iQ-R/F Series, GX Works3, Ladder Logic</p>
                            <div className={styles.skillBar}>
                                <div className={styles.skillBarFill} style={{ width: '95%' }} />
                            </div>
                        </div>
                        <div className={styles.skillCard}>
                            <div className={styles.skillIcon}>🔧</div>
                            <h4>Mechanical Design</h4>
                            <p>CAD modeling, hardware assembly, precision mechanical systems</p>
                            <div className={styles.skillBar}>
                                <div className={styles.skillBarFill} style={{ width: '90%' }} />
                            </div>
                        </div>
                        <div className={styles.skillCard}>
                            <div className={styles.skillIcon}>📺</div>
                            <h4>HMI Design</h4>
                            <p>GT Designer3, intuitive operator interfaces</p>
                            <div className={styles.skillBar}>
                                <div className={styles.skillBarFill} style={{ width: '88%' }} />
                            </div>
                        </div>
                        <div className={styles.skillCard}>
                            <div className={styles.skillIcon}>🌐</div>
                            <h4>Networking</h4>
                            <p>CC-Link IE, Ethernet/IP, industrial communication protocols</p>
                            <div className={styles.skillBar}>
                                <div className={styles.skillBarFill} style={{ width: '85%' }} />
                            </div>
                        </div>
                        <a href="https://github.com/Neal006/CON-SOL-E_VISION_SYSTEM" target="_blank" rel="noopener noreferrer" className={styles.skillCard} style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}>
                            <div className={styles.skillIcon}>🔍</div>
                            <h4>Vision Systems</h4>
                            <p>Machine vision for inspection, part detection, and quality control</p>
                            <div className={styles.skillBar}>
                                <div className={styles.skillBarFill} style={{ width: '80%' }} />
                            </div>
                        </a>
                        <div className={styles.skillCard}>
                            <div className={styles.skillIcon}>🧠</div>
                            <h4>Generative AI</h4>
                            <p>RAG pipelines, LLMs, chatbot development, predictive maintenance</p>
                            <div className={styles.skillBar}>
                                <div className={styles.skillBarFill} style={{ width: '85%' }} />
                            </div>
                        </div>
                        <div className={styles.skillCard}>
                            <div className={styles.skillIcon}>🏷️</div>
                            <h4>Data Annotation & Camera Calibration</h4>
                            <p>Annotating Defects using Roboflow and Camera Calibration for the Vision System</p>
                            <div className={styles.skillBar}>
                                <div className={styles.skillBarFill} style={{ width: '85%' }} />
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Achievement Section */}
            <section className={styles.achievement}>
                <div className={styles.achievementContainer}>
                    <div className={styles.achievementBadge}>4th</div>
                    <h2>
                        National Level <span>Achievement</span>
                    </h2>
                    <p>
                        We are proud to have secured 4th position at the 6th Mitsubishi Electric Cup
                        National Level, competing against the best engineering teams from universities
                        across India. This achievement is a testament to our team&apos;s dedication,
                        hard work, and technical excellence.
                    </p>
                </div>
            </section>
        </div>
    );
}
