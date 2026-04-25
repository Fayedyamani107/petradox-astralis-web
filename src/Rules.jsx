import React from 'react';
import { Link } from 'react-router-dom';

const Rules = () => {
    return (
        <div className="rules-container">
            <style>{`
                /* Base styles */
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;900&family=Manrope:wght@300;400;500;600;700&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

                .rules-container {
                    font-family: 'Manrope', sans-serif;
                    background-color: #12121d;
                    background-image: 
                        radial-gradient(circle at 20% 30%, rgba(75, 0, 130, 0.15) 0%, transparent 40%),
                        radial-gradient(circle at 80% 70%, rgba(30, 55, 170, 0.15) 0%, transparent 40%);
                    background-attachment: fixed;
                    color: #e3e0f1;
                    min-height: 100vh;
                    font-size: 16px;
                    line-height: 1.5;
                    overflow-x: hidden;
                }

                .rules-container *::selection {
                    background-color: #4b0082;
                    color: #ddb7ff;
                }

                .material-symbols-outlined {
                    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
                }

                /* General components */
                .glass-panel {
                    background: rgba(18, 18, 29, 0.6);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 0.5rem;
                }

                .glow-border {
                    transition: all 0.3s ease;
                }

                .glow-border:hover {
                    border-color: #ddb7ff;
                    box-shadow: 0 0 15px rgba(221, 183, 255, 0.2);
                }

                /* Nav */
                .navbar {
                    position: fixed;
                    top: 0;
                    width: 100%;
                    z-index: 50;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    background-color: rgba(2, 6, 23, 0.6);
                    backdrop-filter: blur(12px);
                    box-shadow: 0 4px 30px rgba(0,0,0,0.1);
                }

                .nav-container {
                    max-width: 1280px;
                    margin: 0 auto;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 2rem;
                    height: 5rem;
                }

                .logo {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 1.5rem;
                    font-weight: 900;
                    color: white;
                    letter-spacing: -0.05em;
                    filter: drop-shadow(0 0 10px rgba(75,0,130,0.8));
                    text-decoration: none;
                }

                .nav-links {
                    display: none;
                    align-items: center;
                    gap: 2rem;
                    height: 100%;
                }

                @media (min-width: 768px) {
                    .nav-links {
                        display: flex;
                    }
                }

                .nav-link {
                    font-family: 'Space Grotesk', sans-serif;
                    letter-spacing: 0.05em;
                    text-transform: uppercase;
                    font-size: 0.75rem;
                    font-weight: 700;
                    color: #cbd5e1;
                    text-decoration: none;
                    transition: all 0.2s;
                }

                .nav-link:hover {
                    color: white;
                }

                .nav-link.active {
                    color: #818cf8;
                    border-bottom: 2px solid #6366f1;
                    padding-bottom: 0.25rem;
                }

                .play-btn {
                    background-color: #4f46e5;
                    color: white;
                    padding: 0.625rem 1.5rem;
                    border-radius: 0.5rem;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    letter-spacing: 0.1em;
                    font-weight: 700;
                    text-transform: uppercase;
                    border: none;
                    cursor: pointer;
                    transition: all 0.2s;
                    box-shadow: 0 0 15px rgba(79,70,229,0.4);
                }

                .play-btn:hover {
                    background-color: #6366f1;
                }

                .play-btn:active {
                    transform: scale(0.95);
                }

                /* Main Content */
                .main-content {
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 8rem 2rem 5rem 2rem;
                }

                /* Hero Section */
                .hero-section {
                    margin-bottom: 5rem;
                    text-align: center;
                    position: relative;
                }

                .hero-glow {
                    position: absolute;
                    top: -5rem;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 100%;
                    height: 24rem;
                    background-color: rgba(221, 183, 255, 0.05);
                    filter: blur(120px);
                    border-radius: 50%;
                    pointer-events: none;
                }

                .hero-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 48px;
                    font-weight: 700;
                    color: #ddb7ff;
                    margin-bottom: 1.5rem;
                    margin-top: 0;
                    letter-spacing: -0.02em;
                    line-height: 1.1;
                    filter: drop-shadow(0 1px 2px rgba(0,0,0,0.1));
                }

                .hero-desc {
                    font-size: 18px;
                    color: #cec3d3;
                    max-width: 42rem;
                    margin: 0 auto;
                }

                /* Rules Grid */
                .rules-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                }

                .rule-section {
                    padding: 1.5rem;
                }

                .rule-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    cursor: pointer;
                }

                .rule-header-left {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                }

                .rule-icon-box {
                    width: 3rem;
                    height: 3rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .bg-primary-box {
                    background-color: #4b0082;
                    color: #ddb7ff;
                    border: 1px solid rgba(221, 183, 255, 0.2);
                }

                .bg-secondary-box {
                    background-color: #3037aa;
                    color: #bfc2ff;
                    border: 1px solid rgba(191, 194, 255, 0.2);
                }

                .bg-tertiary-box {
                    background-color: #c9a900;
                    color: #e9c400;
                    border: 1px solid rgba(233, 196, 0, 0.2);
                }

                .rule-section-label {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    display: block;
                    margin-bottom: 0.25rem;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                }

                .text-primary-color { color: #ddb7ff; }
                .text-secondary-color { color: #bfc2ff; }
                .text-tertiary-color { color: #e9c400; }

                .rule-section-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 32px;
                    font-weight: 600;
                    color: white;
                    margin: 0;
                    letter-spacing: -0.01em;
                }

                .chevron-icon {
                    color: #cec3d3;
                    transition: color 0.3s;
                }

                .rule-section:hover .chevron-icon.primary { color: #ddb7ff; }
                .rule-section:hover .chevron-icon.secondary { color: #bfc2ff; }
                .rule-section:hover .chevron-icon.tertiary { color: #e9c400; }

                .rule-items-grid {
                    margin-top: 3rem;
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                }

                @media (min-width: 768px) {
                    .rule-items-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                .rule-item {
                    padding: 1.5rem;
                    background-color: rgba(255, 255, 255, 0.05);
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }

                .border-primary-left { border-left: 2px solid rgba(221, 183, 255, 0.3); }
                .border-secondary-left { border-left: 2px solid rgba(191, 194, 255, 0.3); }
                .border-tertiary-left { border-left: 2px solid rgba(233, 196, 0, 0.3); }

                .rule-item-header {
                    display: flex;
                    align-items: center;
                    gap: 0.25rem;
                }

                .rule-number {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 10px;
                    font-weight: 700;
                }

                .rule-item-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 14px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    margin: 0;
                }

                .rule-item-desc {
                    font-size: 16px;
                    color: #cec3d3;
                    line-height: 1.625;
                    margin: 0;
                }

                /* Warning Callout */
                .warning-callout {
                    margin-top: 5rem;
                    padding: 3rem;
                    border: 2px solid rgba(255, 180, 171, 0.2);
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 1.5rem;
                    text-align: center;
                }

                @media (min-width: 768px) {
                    .warning-callout {
                        flex-direction: row;
                        text-align: left;
                    }
                }

                .warning-icon-box {
                    width: 4rem;
                    height: 4rem;
                    flex-shrink: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background-color: #93000a;
                    color: #ffb4ab;
                    border-radius: 50%;
                }

                .warning-content {
                    flex-grow: 1;
                }

                .warning-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 24px;
                    font-weight: 500;
                    color: white;
                    margin-bottom: 0.25rem;
                    margin-top: 0;
                }

                .warning-desc {
                    color: #cec3d3;
                    font-style: italic;
                    margin: 0;
                }

                .warning-action {
                    margin-left: auto;
                }

                .btn-history {
                    background-color: #343440;
                    color: #e3e0f1;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    padding: 1rem 1.5rem;
                    border: none;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.3s;
                }

                .btn-history:hover {
                    background-color: #383845;
                }

                /* Footer */
                .footer {
                    width: 100%;
                    padding: 3rem 0;
                    margin-top: 5rem;
                    background-color: #020617;
                    border-top: 1px solid rgba(99, 102, 241, 0.2);
                }

                .footer-container {
                    max-width: 1280px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    align-items: center;
                    padding: 0 2rem;
                    gap: 1.5rem;
                }

                @media (min-width: 768px) {
                    .footer-container {
                        flex-direction: row;
                    }
                }

                .footer-logo {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #6366f1;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                }

                .footer-links {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 2rem;
                }

                .footer-link {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 0.875rem;
                    color: #64748b;
                    text-decoration: none;
                    transition: all 0.3s;
                }

                .footer-link:hover {
                    color: #a5b4fc;
                    transform: translateY(-2px);
                }

                .footer-copyright {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 0.875rem;
                    color: #94a3b8;
                }
            `}</style>

            {/* TopNavBar */}
            <header className="navbar">
                <div className="nav-container">
                    <div className="logo">
                        PetraDoxAstralis
                    </div>
                    <nav className="nav-links">
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/forum" className="nav-link">Forum</Link>
                        <Link to="/staff" className="nav-link">Staff</Link>
                        <Link to="/store" className="nav-link">Store</Link>
                        <Link to="/support" className="nav-link">Support</Link>
                        <Link to="/rules" className="nav-link active">Rules</Link>
                        <Link to="/punishments" className="nav-link">Punishments</Link>
                    </nav>
                    <button className="play-btn">
                        Play Now
                    </button>
                </div>
            </header>

            <main className="main-content">
                {/* Hero Section */}
                <section className="hero-section">
                    <div className="hero-glow"></div>
                    <h1 className="hero-title">Celestial Authority</h1>
                    <p className="hero-desc">
                        Our codex ensures the stability of the PetraDoxAstralis cosmos. Failure to comply with these directives will result in administrative sanction.
                    </p>
                </section>

                {/* Rules Grid */}
                <div className="rules-grid">
                    {/* General Rules */}
                    <div className="glass-panel rule-section glow-border">
                        <div className="rule-header">
                            <div className="rule-header-left">
                                <div className="rule-icon-box bg-primary-box">
                                    <span className="material-symbols-outlined" style={{fontSize: "24px"}}>gavel</span>
                                </div>
                                <div>
                                    <span className="rule-section-label text-primary-color">SECTION 01</span>
                                    <h2 className="rule-section-title">General Rules</h2>
                                </div>
                            </div>
                            <span className="material-symbols-outlined chevron-icon primary">expand_more</span>
                        </div>
                        <div className="rule-items-grid">
                            <div className="rule-item border-primary-left">
                                <div className="rule-item-header text-primary-color">
                                    <span className="rule-number">1.1</span>
                                    <h3 className="rule-item-title">Universal Conduct</h3>
                                </div>
                                <p className="rule-item-desc">Respect is mandatory. Toxicity, harassment, or hate speech toward players or staff is strictly prohibited across all community platforms.</p>
                            </div>
                            <div className="rule-item border-primary-left">
                                <div className="rule-item-header text-primary-color">
                                    <span className="rule-number">1.2</span>
                                    <h3 className="rule-item-title">Account Security</h3>
                                </div>
                                <p className="rule-item-desc">Users are responsible for their own accounts. "My brother was playing" is not a valid excuse for rule violations.</p>
                            </div>
                            <div className="rule-item border-primary-left">
                                <div className="rule-item-header text-primary-color">
                                    <span className="rule-number">1.3</span>
                                    <h3 className="rule-item-title">Advertising</h3>
                                </div>
                                <p className="rule-item-desc">Promotion of external servers, sites, or services without prior celestial authorization is strictly forbidden.</p>
                            </div>
                            <div className="rule-item border-primary-left">
                                <div className="rule-item-header text-primary-color">
                                    <span className="rule-number">1.4</span>
                                    <h3 className="rule-item-title">Impersonation</h3>
                                </div>
                                <p className="rule-item-desc">Impersonating staff members or high-ranking players to gain advantages will result in a permanent ban.</p>
                            </div>
                        </div>
                    </div>

                    {/* Gameplay & Technical */}
                    <div className="glass-panel rule-section glow-border">
                        <div className="rule-header">
                            <div className="rule-header-left">
                                <div className="rule-icon-box bg-secondary-box">
                                    <span className="material-symbols-outlined" style={{fontSize: "24px"}}>settings</span>
                                </div>
                                <div>
                                    <span className="rule-section-label text-secondary-color">SECTION 02</span>
                                    <h2 className="rule-section-title">Gameplay & Technical</h2>
                                </div>
                            </div>
                            <span className="material-symbols-outlined chevron-icon secondary">expand_more</span>
                        </div>
                        <div className="rule-items-grid">
                            <div className="rule-item border-secondary-left">
                                <div className="rule-item-header text-secondary-color">
                                    <span className="rule-number">2.1</span>
                                    <h3 className="rule-item-title">Modifications</h3>
                                </div>
                                <p className="rule-item-desc">Only approved cosmetic and performance mods are allowed. Any client-side advantage (x-ray, reach, fly) is a zero-tolerance offense.</p>
                            </div>
                            <div className="rule-item border-secondary-left">
                                <div className="rule-item-header text-secondary-color">
                                    <span className="rule-number">2.2</span>
                                    <h3 className="rule-item-title">Exploit Disclosure</h3>
                                </div>
                                <p className="rule-item-desc">Discovering a bug requires reporting it. Abuse of server mechanics for personal gain will lead to an economy wipe.</p>
                            </div>
                            <div className="rule-item border-secondary-left">
                                <div className="rule-item-header text-secondary-color">
                                    <span className="rule-number">2.3</span>
                                    <h3 className="rule-item-title">Automation</h3>
                                </div>
                                <p className="rule-item-desc">Auto-clickers, macro-scripts, and AFK-bypass machines are prohibited to maintain a fair competitive environment.</p>
                            </div>
                            <div className="rule-item border-secondary-left">
                                <div className="rule-item-header text-secondary-color">
                                    <span className="rule-number">2.4</span>
                                    <h3 className="rule-item-title">Lag Creation</h3>
                                </div>
                                <p className="rule-item-desc">Intentional creation of lag machines or entities that degrade server performance is strictly prohibited.</p>
                            </div>
                        </div>
                    </div>

                    {/* Clan & Alliance Rules */}
                    <div className="glass-panel rule-section glow-border">
                        <div className="rule-header">
                            <div className="rule-header-left">
                                <div className="rule-icon-box bg-tertiary-box">
                                    <span className="material-symbols-outlined" style={{fontSize: "24px"}}>group</span>
                                </div>
                                <div>
                                    <span className="rule-section-label text-tertiary-color">SECTION 03</span>
                                    <h2 className="rule-section-title">Clan & Alliance Rules</h2>
                                </div>
                            </div>
                            <span className="material-symbols-outlined chevron-icon tertiary">expand_more</span>
                        </div>
                        <div className="rule-items-grid">
                            <div className="rule-item border-tertiary-left">
                                <div className="rule-item-header text-tertiary-color">
                                    <span className="rule-number">3.1</span>
                                    <h3 className="rule-item-title">Team Limits</h3>
                                </div>
                                <p className="rule-item-desc">Exceeding the maximum clan member count through "subs" or unregistered alliances is considered teaming.</p>
                            </div>
                            <div className="rule-item border-tertiary-left">
                                <div className="rule-item-header text-tertiary-color">
                                    <span className="rule-number">3.2</span>
                                    <h3 className="rule-item-title">Insiding</h3>
                                </div>
                                <p className="rule-item-desc">Gaining access to a clan only to steal assets or sabotage their base will result in a global blacklist.</p>
                            </div>
                            <div className="rule-item border-tertiary-left">
                                <div className="rule-item-header text-tertiary-color">
                                    <span className="rule-number">3.3</span>
                                    <h3 className="rule-item-title">Territory War</h3>
                                </div>
                                <p className="rule-item-desc">Base griefing outside of official war declarations is permitted within reason, but excessive persistent harassment is not.</p>
                            </div>
                            <div className="rule-item border-tertiary-left">
                                <div className="rule-item-header text-tertiary-color">
                                    <span className="rule-number">3.4</span>
                                    <h3 className="rule-item-title">Mergers</h3>
                                </div>
                                <p className="rule-item-desc">All clan mergers must be logged via the Staff Support channel to prevent administrative confusion during raids.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Warning Callout */}
                <section className="glass-panel warning-callout">
                    <div className="warning-icon-box">
                        <span className="material-symbols-outlined" style={{fontSize: "30px"}}>report</span>
                    </div>
                    <div className="warning-content">
                        <h3 className="warning-title">Notice: Enforcement Protocols</h3>
                        <p className="warning-desc">The PetraDoxAstralis staff reserves the right to modify these rules at any time. Ignorance of the law is not an excuse. Administrators have the final say in all disputes.</p>
                    </div>
                    <div className="warning-action">
                        <button className="btn-history">
                            <span className="material-symbols-outlined" style={{fontSize: "14px"}}>history</span>
                            Revision History
                        </button>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-container">
                    <div className="footer-logo">
                        PetraDoxAstralis
                    </div>
                    <div className="footer-links">
                        <a href="#" className="footer-link">Discord</a>
                        <a href="#" className="footer-link">Twitter</a>
                        <a href="#" className="footer-link">Wiki</a>
                        <a href="#" className="footer-link">Punishments</a>
                        <a href="#" className="footer-link">Status</a>
                    </div>
                    <div className="footer-copyright">
                        © 2024 PetraDoxAstralis. Celestial Authority Administered.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Rules;
