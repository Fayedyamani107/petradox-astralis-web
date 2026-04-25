import React from 'react';
import { Link } from 'react-router-dom';

const Support = () => {
    return (
        <div className="support-container">
            <style>{`
                /* Base styles */
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;900&family=Manrope:wght@300;400;500;600;700&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

                .support-container {
                    font-family: 'Manrope', sans-serif;
                    background-color: #12121d;
                    background-image: 
                        radial-gradient(circle at 20% 30%, rgba(75, 0, 130, 0.15) 0%, transparent 40%),
                        radial-gradient(circle at 80% 70%, rgba(48, 55, 170, 0.1) 0%, transparent 40%);
                    background-attachment: fixed;
                    color: #e3e0f1;
                    min-height: 100vh;
                    font-size: 16px;
                    line-height: 1.5;
                    overflow-x: hidden;
                }

                .support-container *::selection {
                    background-color: rgba(221, 183, 255, 0.3); /* primary/30 */
                }

                .material-symbols-outlined {
                    font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
                }

                /* General components */
                .glass-panel {
                    background: rgba(25, 25, 35, 0.6);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 0.5rem;
                }

                .glow-border:hover {
                    border-color: rgba(221, 183, 255, 0.4);
                    box-shadow: 0 0 20px rgba(186, 126, 244, 0.1);
                }

                .coordinate-label {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 10px;
                    color: rgba(221, 183, 255, 0.4);
                    position: absolute;
                    top: 8px;
                    left: 8px;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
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

                .nav-actions {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }

                .search-btn {
                    background: none;
                    border: none;
                    color: #cbd5e1;
                    cursor: pointer;
                    transition: color 0.3s;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .search-btn:hover {
                    color: white;
                }

                .play-btn {
                    background-color: #ddb7ff;
                    color: #4a0080;
                    padding: 0.5rem 1.5rem;
                    border-radius: 0.5rem;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    letter-spacing: 0.1em;
                    font-weight: 700;
                    text-transform: uppercase;
                    border: none;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .play-btn:hover {
                    filter: brightness(1.1);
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
                .hero-header {
                    margin-bottom: 5rem;
                    text-align: center;
                }

                .hero-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 48px;
                    font-weight: 700;
                    color: #ddb7ff;
                    margin-bottom: 1rem;
                    margin-top: 0;
                    letter-spacing: -0.02em;
                    line-height: 1.1;
                }

                .hero-desc {
                    font-size: 18px;
                    color: #cec3d3;
                    max-width: 42rem;
                    margin: 0 auto;
                }

                /* Grid Layout */
                .support-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                }

                @media (min-width: 1024px) {
                    .support-grid {
                        grid-template-columns: repeat(12, 1fr);
                    }
                }

                /* FAQ Section */
                .faq-section {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }

                @media (min-width: 1024px) {
                    .faq-section {
                        grid-column: span 7;
                    }
                }

                .faq-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 0.5rem;
                }

                .faq-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 32px;
                    font-weight: 600;
                    margin: 0;
                    letter-spacing: -0.01em;
                }

                .faq-version {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    color: #bfc2ff;
                    text-transform: uppercase;
                    letter-spacing: 0.2em;
                }

                .faq-item {
                    padding: 1.5rem;
                    position: relative;
                }

                .faq-details summary {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    cursor: pointer;
                    list-style: none;
                }

                .faq-details summary::-webkit-details-marker {
                    display: none;
                }

                .faq-summary-left {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }

                .faq-icon-primary {
                    color: #ddb7ff;
                }

                .faq-question {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 24px;
                    font-weight: 500;
                    color: #e3e0f1;
                    margin: 0;
                }

                .faq-chevron {
                    color: #978d9d;
                    transition: transform 0.3s;
                }

                .faq-details[open] .faq-chevron {
                    transform: rotate(180deg);
                }

                .faq-answer {
                    margin-top: 1rem;
                    padding-top: 1rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.05);
                    color: #cec3d3;
                    line-height: 1.625;
                }

                .faq-code {
                    background-color: rgba(221, 183, 255, 0.1);
                    color: #ddb7ff;
                    padding: 0.25rem 0.5rem;
                    border-radius: 0.25rem;
                    font-family: monospace;
                }

                /* Ticket System */
                .ticket-aside {
                    display: flex;
                    flex-direction: column;
                }

                @media (min-width: 1024px) {
                    .ticket-aside {
                        grid-column: span 5;
                    }
                }

                .ticket-panel {
                    padding: 3rem;
                    position: relative;
                    border-top: 2px solid #e9c400;
                }

                .ticket-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 32px;
                    font-weight: 600;
                    margin-bottom: 0.5rem;
                    margin-top: 0;
                }

                .ticket-desc {
                    color: #cec3d3;
                    margin-bottom: 2rem;
                }

                .ticket-form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }

                .form-group {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                .form-label {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    color: #978d9d;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }

                .form-input, .form-select, .form-textarea {
                    width: 100%;
                    background-color: #1b1a26;
                    border: none;
                    border-bottom: 2px solid #978d9d;
                    color: #e3e0f1;
                    padding: 0.75rem 0;
                    font-family: 'Manrope', sans-serif;
                    font-size: 16px;
                    outline: none;
                    transition: border-color 0.3s;
                    box-sizing: border-box;
                }

                .form-input:focus, .form-select:focus, .form-textarea:focus {
                    border-bottom-color: #e9c400;
                }

                .form-input::placeholder, .form-textarea::placeholder {
                    color: rgba(227, 224, 241, 0.4);
                }

                .form-textarea {
                    resize: none;
                }

                .form-select {
                    appearance: none;
                    -webkit-appearance: none;
                    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23978d9d'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
                    background-repeat: no-repeat;
                    background-position: right 0.5rem center;
                    background-size: 1rem;
                }

                .form-select option {
                    background-color: #1b1a26;
                }

                .form-submit-container {
                    padding-top: 1rem;
                }

                .btn-submit {
                    width: 100%;
                    background-image: linear-gradient(to right, #4b0082, #3037aa);
                    color: white;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    text-transform: uppercase;
                    padding: 1rem;
                    border-radius: 0.25rem;
                    border: 1px solid rgba(221, 183, 255, 0.2);
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                    transition: all 0.3s;
                }

                .btn-submit:hover {
                    filter: brightness(1.25);
                }

                /* Visualizer */
                .visualizer-panel {
                    padding: 1.5rem;
                    margin-top: 1.5rem;
                }

                .vis-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1rem;
                }

                .vis-label {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    color: #bfc2ff;
                }

                .vis-status {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }

                .vis-dot {
                    width: 0.5rem;
                    height: 0.5rem;
                    border-radius: 50%;
                    background-color: #e9c400;
                    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
                }

                .vis-status-text {
                    font-size: 12px;
                    color: #e9c400;
                    font-weight: 700;
                }

                .vis-bar-bg {
                    height: 0.25rem;
                    background-color: #343440;
                    width: 100%;
                    position: relative;
                }

                .vis-bar-fill {
                    position: absolute;
                    top: 0;
                    left: 0;
                    height: 100%;
                    background-color: #e9c400;
                    width: 75%;
                    box-shadow: 0 0 10px rgba(233,196,0,0.5);
                }

                .vis-footer-text {
                    font-size: 10px;
                    color: #978d9d;
                    margin-top: 0.5rem;
                    font-family: 'Space Grotesk', sans-serif;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                }

                /* Category Grid */
                .category-grid {
                    margin-top: 5rem;
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                }

                @media (min-width: 768px) {
                    .category-grid {
                        grid-template-columns: repeat(4, 1fr);
                    }
                }

                .category-box {
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.3s;
                }

                .category-box:hover {
                    background-color: rgba(221, 183, 255, 0.05);
                }

                .cat-icon {
                    font-size: 48px;
                    margin-bottom: 1rem;
                }

                .cat-icon.primary { color: #ddb7ff; }
                .cat-icon.secondary { color: #bfc2ff; }
                .cat-icon.tertiary { color: #e9c400; }
                .cat-icon.error { color: #ffdad6; } /* on-error-container */

                .cat-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 24px;
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                    margin-top: 0;
                }

                .cat-desc {
                    font-size: 14px;
                    color: #cec3d3;
                    margin: 0;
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
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #6366f1;
                    letter-spacing: 0.1em;
                    font-family: 'Space Grotesk', sans-serif;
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
                    color: white;
                }

                .footer-copyright {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 0.875rem;
                    color: #94a3b8;
                    margin: 0;
                }

                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: .5; }
                }
            `}</style>

            {/* TopNavBar */}
            <nav className="navbar">
                <div className="nav-container">
                    <div className="logo">
                        PetraDoxAstralis
                    </div>
                    <div className="nav-links">
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/forum" className="nav-link">Forum</Link>
                        <Link to="/staff" className="nav-link">Staff</Link>
                        <Link to="/store" className="nav-link">Store</Link>
                        <Link to="/support" className="nav-link active">Support</Link>
                        <Link to="/rules" className="nav-link">Rules</Link>
                        <Link to="/punishments" className="nav-link">Punishments</Link>
                    </div>
                    <div className="nav-actions">
                        <button className="search-btn">
                            <span className="material-symbols-outlined">search</span>
                        </button>
                        <button className="play-btn">
                            Play Now
                        </button>
                    </div>
                </div>
            </nav>

            <main className="main-content">
                {/* Hero Section */}
                <header className="hero-header">
                    <h1 className="hero-title">Command Center</h1>
                    <p className="hero-desc">
                        Access celestial logs, troubleshoot neural links, or transmit a priority beacon to the Astral Administration.
                    </p>
                </header>

                <div className="support-grid">
                    {/* FAQ Section */}
                    <section className="faq-section">
                        <div className="faq-header">
                            <h2 className="faq-title">Knowledge Archives</h2>
                            <span className="faq-version">Database v4.0.2</span>
                        </div>

                        {/* Expandable Accordion Items */}
                        <div className="glass-panel faq-item glow-border">
                            <span className="coordinate-label">REF: FAQ_01</span>
                            <details className="faq-details">
                                <summary>
                                    <div className="faq-summary-left">
                                        <span className="material-symbols-outlined faq-icon-primary">account_circle</span>
                                        <h3 className="faq-question">How do I recover a lost Rank?</h3>
                                    </div>
                                    <span className="material-symbols-outlined faq-chevron">expand_more</span>
                                </summary>
                                <div className="faq-answer">
                                    If your celestial rank has been de-synchronized, please ensure your account is linked to your Discord profile. If synchronization fails, use the 'Submit a Ticket' portal with your unique Transaction ID. Our Astral Chronomancers will verify your status within 24 standard cycles.
                                </div>
                            </details>
                        </div>

                        <div className="glass-panel faq-item glow-border">
                            <span className="coordinate-label">REF: FAQ_02</span>
                            <details className="faq-details">
                                <summary>
                                    <div className="faq-summary-left">
                                        <span className="material-symbols-outlined faq-icon-primary">security</span>
                                        <h3 className="faq-question">Appeal a Galactic Suspension</h3>
                                    </div>
                                    <span className="material-symbols-outlined faq-chevron">expand_more</span>
                                </summary>
                                <div className="faq-answer">
                                    Appeals must be submitted through the Forum's Punishments sector. Please include all relevant celestial coordinates (logs) and your evidence of diplomatic immunity. Decisions made by the High Council are final.
                                </div>
                            </details>
                        </div>

                        <div className="glass-panel faq-item glow-border">
                            <span className="coordinate-label">REF: FAQ_03</span>
                            <details className="faq-details">
                                <summary>
                                    <div className="faq-summary-left">
                                        <span className="material-symbols-outlined faq-icon-primary">rocket_launch</span>
                                        <h3 className="faq-question">Lag and Latency Anomalies</h3>
                                    </div>
                                    <span className="material-symbols-outlined faq-chevron">expand_more</span>
                                </summary>
                                <div className="faq-answer">
                                    Check the Status page for real-time node health. If your individual connection is unstable, try resetting your neural router or switching to our alternate gateway: <code className="faq-code">proxy.petradox.astralis</code>.
                                </div>
                            </details>
                        </div>

                        <div className="glass-panel faq-item glow-border">
                            <span className="coordinate-label">REF: FAQ_04</span>
                            <details className="faq-details">
                                <summary>
                                    <div className="faq-summary-left">
                                        <span className="material-symbols-outlined faq-icon-primary">shopping_cart</span>
                                        <h3 className="faq-question">Celestial Store Issues</h3>
                                    </div>
                                    <span className="material-symbols-outlined faq-chevron">expand_more</span>
                                </summary>
                                <div className="faq-answer">
                                    Items usually arrive within 5 minutes. If yours has been delayed, do not leave the server. Type <code className="faq-code">/sync</code> in-game to force a refresh of your interstellar inventory.
                                </div>
                            </details>
                        </div>
                    </section>

                    {/* Ticket System */}
                    <aside className="ticket-aside">
                        <div className="glass-panel ticket-panel">
                            <span className="coordinate-label">TRANS_CHANNEL_SECURE</span>
                            <h2 className="ticket-title">Submit a Ticket</h2>
                            <p className="ticket-desc">Direct neural uplink to our support staff.</p>
                            
                            <form className="ticket-form" onSubmit={(e) => e.preventDefault()}>
                                <div className="form-group">
                                    <label className="form-label">Pilot Identity (Username)</label>
                                    <input className="form-input" placeholder="e.g. Commander_Xero" type="text" />
                                </div>
                                
                                <div className="form-group">
                                    <label className="form-label">Incident Sector</label>
                                    <select className="form-select">
                                        <option>Billing & Store</option>
                                        <option>Technical Anomaly</option>
                                        <option>Report Misconduct</option>
                                        <option>General Inquiry</option>
                                    </select>
                                </div>
                                
                                <div className="form-group">
                                    <label className="form-label">Transmission Content</label>
                                    <textarea className="form-textarea" placeholder="Describe the anomaly in detail..." rows="4"></textarea>
                                </div>
                                
                                <div className="form-submit-container">
                                    <button className="btn-submit" type="submit">
                                        <span className="material-symbols-outlined" style={{fontSize: "18px"}}>send</span>
                                        TRANSMIT BEACON
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Server Load Visualizer */}
                        <div className="glass-panel visualizer-panel">
                            <div className="vis-header">
                                <span className="vis-label">STAFF AVAILABILITY</span>
                                <div className="vis-status">
                                    <span className="vis-dot"></span>
                                    <span className="vis-status-text">ONLINE</span>
                                </div>
                            </div>
                            <div className="vis-bar-bg">
                                <div className="vis-bar-fill"></div>
                            </div>
                            <p className="vis-footer-text">Response Probability: High (12-24h)</p>
                        </div>
                    </aside>
                </div>

                {/* Category Grid */}
                <section className="category-grid">
                    <div className="glass-panel category-box group">
                        <span className="material-symbols-outlined cat-icon primary">book_2</span>
                        <h3 className="cat-title">Wiki</h3>
                        <p className="cat-desc">Complete cosmic atlas of game mechanics.</p>
                    </div>
                    
                    <div className="glass-panel category-box group">
                        <span className="material-symbols-outlined cat-icon secondary">forum</span>
                        <h3 className="cat-title">Discord</h3>
                        <p className="cat-desc">Real-time transmissions with pilots.</p>
                    </div>
                    
                    <div className="glass-panel category-box group">
                        <span className="material-symbols-outlined cat-icon tertiary">policy</span>
                        <h3 className="cat-title">Status</h3>
                        <p className="cat-desc">Node health and gateway monitoring.</p>
                    </div>
                    
                    <div className="glass-panel category-box group">
                        <span className="material-symbols-outlined cat-icon error">gavel</span>
                        <h3 className="cat-title">Bans</h3>
                        <p className="cat-desc">List of exiled galactic travelers.</p>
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

export default Support;
