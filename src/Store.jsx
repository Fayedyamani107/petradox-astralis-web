import React from 'react';
import { Link } from 'react-router-dom';

const Store = () => {
    return (
        <div className="store-container">
            <style>{`
                /* Base styles */
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Manrope:wght@400;500;600&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

                .store-container {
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

                .store-container *::selection {
                    background-color: #4b0082;
                    color: #ddb7ff;
                }

                .material-symbols-outlined {
                    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
                }

                .glass-panel {
                    backdrop-filter: blur(12px);
                    background-color: rgba(26, 26, 42, 0.6);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 0.5rem;
                }

                .glow-gold {
                    box-shadow: 0 0 20px rgba(233, 196, 0, 0.2);
                }
                
                .glow-gold:hover {
                    box-shadow: 0 0 30px rgba(233, 196, 0, 0.4);
                }

                .coordinate-label {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 10px;
                    color: rgba(255, 255, 255, 0.3);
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

                .play-btn {
                    background-color: #4b0082;
                    color: #ddb7ff;
                    padding: 0.5rem 1.5rem;
                    border-radius: 0.5rem;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    line-height: 1;
                    letter-spacing: 0.1em;
                    font-weight: 700;
                    text-transform: uppercase;
                    border: none;
                    cursor: pointer;
                    transition: all 0.3s;
                }

                .play-btn:hover {
                    background-color: rgba(255, 255, 255, 0.05);
                    backdrop-filter: blur(16px);
                }
                
                .play-btn:active {
                    transform: scale(0.95);
                }

                /* Main Content */
                .main-content {
                    padding-top: 8rem;
                    padding-bottom: 5rem;
                    padding-left: 2rem;
                    padding-right: 2rem;
                    max-width: 1280px;
                    margin: 0 auto;
                }

                /* Hero Section */
                .hero-header {
                    margin-bottom: 5rem;
                    text-align: center;
                    position: relative;
                    overflow: hidden;
                    padding: 3rem 0;
                }

                .hero-bg {
                    position: absolute;
                    inset: 0;
                    z-index: 0;
                    opacity: 0.2;
                }

                .hero-bg-img {
                    width: 100%;
                    height: 100%;
                    background-image: url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=2048');
                    background-size: cover;
                    background-position: center;
                }

                .hero-content {
                    position: relative;
                    z-index: 10;
                }

                .hero-badge {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    color: #ddb7ff;
                    text-transform: uppercase;
                    letter-spacing: 0.3em;
                    font-weight: 700;
                    margin-bottom: 1rem;
                    display: block;
                }

                .hero-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 48px;
                    font-weight: 700;
                    letter-spacing: -0.02em;
                    line-height: 1.1;
                    margin-bottom: 1.5rem;
                    margin-top: 0;
                }

                .hero-desc {
                    font-size: 18px;
                    color: #cec3d3;
                    max-width: 42rem;
                    margin: 0 auto;
                }

                /* Benefits Section */
                .benefits-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 24px;
                    margin-bottom: 5rem;
                }

                @media (min-width: 768px) {
                    .benefits-grid {
                        grid-template-columns: repeat(3, 1fr);
                    }
                }

                .benefit-card-main {
                    padding: 24px;
                    position: relative;
                    overflow: hidden;
                }

                @media (min-width: 768px) {
                    .benefit-card-main {
                        grid-column: span 2;
                    }
                }

                .benefit-content {
                    margin-top: 2rem;
                }

                .benefit-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 24px;
                    font-weight: 500;
                    color: #ddb7ff;
                    margin-bottom: 0.75rem;
                    margin-top: 0;
                }

                .benefit-desc {
                    color: #cec3d3;
                    margin-bottom: 1.5rem;
                    max-width: 32rem;
                }

                .benefit-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 1rem;
                }

                .benefit-tag {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.25rem 0.75rem;
                    background-color: rgba(255, 255, 255, 0.05);
                    border-radius: 0.5rem;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }

                .benefit-tag-icon {
                    font-size: 0.875rem;
                    color: #e9c400;
                }

                .benefit-tag-text {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                }

                .benefit-card-side {
                    padding: 24px;
                    position: relative;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }

                .benefit-side-icon-container {
                    margin-top: 1.5rem;
                    display: flex;
                    justify-content: flex-end;
                }

                .benefit-side-icon {
                    font-size: 3.75rem;
                    color: rgba(255, 255, 255, 0.05);
                }

                /* Rank Pricing Grid */
                .rank-header {
                    text-align: center;
                    margin-bottom: 1.5rem;
                }

                .rank-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 32px;
                    font-weight: 600;
                    margin-bottom: 0.25rem;
                    letter-spacing: -0.01em;
                }

                .rank-divider {
                    height: 0.25rem;
                    width: 6rem;
                    background-color: #ddb7ff;
                    margin: 0 auto 1.5rem auto;
                }

                .pricing-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 24px;
                    align-items: flex-start;
                }

                @media (min-width: 768px) {
                    .pricing-grid {
                        grid-template-columns: repeat(3, 1fr);
                    }
                }

                .rank-card {
                    padding: 24px;
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    transition: all 0.3s;
                }

                .rank-card:hover {
                    transform: translateY(-8px);
                }

                .rank-card.featured {
                    border-color: rgba(221, 183, 255, 0.4);
                    background-color: rgba(75, 0, 130, 0.2);
                    z-index: 10;
                    box-shadow: 0 0 40px rgba(75,0,130,0.2);
                }

                @media (min-width: 768px) {
                    .rank-card.featured {
                        transform: scale(1.05);
                    }
                    .rank-card.featured:hover {
                        transform: scale(1.05) translateY(-8px);
                    }
                }

                .popular-badge {
                    position: absolute;
                    top: -1rem;
                    left: 50%;
                    transform: translateX(-50%);
                    background-color: #ddb7ff;
                    color: #4a0080;
                    padding: 0.25rem 1rem;
                    border-radius: 9999px;
                    font-size: 10px;
                    font-family: 'Space Grotesk', sans-serif;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                }

                .rank-card-header {
                    text-align: center;
                    margin-top: 1.5rem;
                    margin-bottom: 2rem;
                }

                .rank-name {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 24px;
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                }

                .rank-name.secondary { color: #bfc2ff; }
                .rank-name.primary { color: #ddb7ff; }
                .rank-name.tertiary { color: #e9c400; }

                .rank-price-container {
                    display: flex;
                    align-items: baseline;
                    justify-content: center;
                    gap: 0.25rem;
                }

                .rank-currency {
                    color: #cec3d3;
                }

                .rank-price {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 48px;
                    font-weight: 700;
                }

                .rank-period {
                    color: #cec3d3;
                    font-size: 0.75rem;
                }

                .rank-features {
                    list-style: none;
                    padding: 0;
                    margin: 0 0 2.5rem 0;
                    flex-grow: 1;
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                .feature-item {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }

                .feature-icon {
                    font-size: 1.125rem;
                }

                .feature-icon.secondary { color: #bfc2ff; }
                .feature-icon.primary { color: #ddb7ff; }
                .feature-icon.tertiary { color: #e9c400; }

                .feature-text {
                    font-size: 0.875rem;
                }

                .btn-buy {
                    width: 100%;
                    padding: 1rem;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    cursor: pointer;
                    transition: all 0.3s;
                    border-radius: 0.25rem;
                }

                .btn-buy:active {
                    transform: scale(0.95);
                }

                .btn-buy-secondary {
                    background-color: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    color: #e3e0f1;
                }

                .btn-buy-secondary:hover {
                    background-color: #3037aa;
                    color: white;
                }

                .btn-buy-primary {
                    background-color: #ddb7ff;
                    color: #4a0080;
                    border: none;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                }

                .btn-buy-primary:hover {
                    filter: brightness(1.25);
                }

                .btn-buy-tertiary {
                    background-color: transparent;
                    border: 2px solid #e9c400;
                    color: #e9c400;
                }

                .btn-buy-tertiary:hover {
                    background-color: #e9c400;
                    color: #221b00;
                    box-shadow: 0 0 20px rgba(233, 196, 0, 0.2);
                }

                /* Stats Grid */
                .stats-section {
                    margin-top: 5rem;
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 24px;
                }

                @media (min-width: 768px) {
                    .stats-section {
                        grid-template-columns: repeat(4, 1fr);
                    }
                }

                .stat-box {
                    padding: 0.75rem;
                    text-align: center;
                }

                .stat-box.bordered {
                    border-color: rgba(233, 196, 0, 0.2);
                }

                .stat-value {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 32px;
                    font-weight: 600;
                    display: block;
                }

                .stat-value.primary { color: #ddb7ff; }
                .stat-value.tertiary { color: #e9c400; }
                .stat-value.secondary { color: #bfc2ff; }
                .stat-value.white { color: #e3e0f1; }

                .stat-label {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 0.75rem;
                    color: #cec3d3;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    font-weight: 700;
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
                    text-transform: uppercase;
                }

                .footer-links {
                    display: flex;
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
            <nav className="navbar">
                <div className="nav-container">
                    <div className="logo">
                        PetraDoxAstralis
                    </div>
                    <div className="nav-links">
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/forum" className="nav-link">Forum</Link>
                        <Link to="/staff" className="nav-link">Staff</Link>
                        <Link to="/store" className="nav-link active">Store</Link>
                        <Link to="/support" className="nav-link">Support</Link>
                        <Link to="/rules" className="nav-link">Rules</Link>
                        <Link to="/punishments" className="nav-link">Punishments</Link>
                    </div>
                    <button className="play-btn">
                        Play Now
                    </button>
                </div>
            </nav>

            <main className="main-content">
                {/* Hero Section */}
                <header className="hero-header">
                    <div className="hero-bg">
                        <div className="hero-bg-img"></div>
                    </div>
                    <div className="hero-content">
                        <span className="hero-badge">Astral Acquisitions</span>
                        <h1 className="hero-title">Celestial Treasury</h1>
                        <p className="hero-desc">
                            Enhance your journey through the cosmos. Every contribution fuels the expansion of our universe and grants you authority within the PetraDox realm.
                        </p>
                    </div>
                </header>

                {/* Benefits Section - Bento Style */}
                <section className="benefits-grid">
                    <div className="glass-panel benefit-card-main group">
                        <span className="coordinate-label absolute top-4 left-4">SEC-01 // SERVER_STABILITY</span>
                        <div className="benefit-content">
                            <h3 className="benefit-title">Unrivaled Infrastructure</h3>
                            <p className="benefit-desc">Your donations directly fund our high-performance dedicated servers, ensuring zero-latency gameplay and 99.9% uptime for the entire community.</p>
                            <div className="benefit-tags">
                                <div className="benefit-tag">
                                    <span className="material-symbols-outlined benefit-tag-icon">bolt</span>
                                    <span className="benefit-tag-text">High Speed</span>
                                </div>
                                <div className="benefit-tag">
                                    <span className="material-symbols-outlined benefit-tag-icon">shield</span>
                                    <span className="benefit-tag-text">DDoS Protected</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="glass-panel benefit-card-side">
                        <span className="coordinate-label absolute top-4 left-4">SEC-02 // LOYALTY_PROGRAM</span>
                        <div className="benefit-content">
                            <h3 className="benefit-title">Eternal Legacy</h3>
                            <p className="benefit-desc" style={{marginBottom: 0}}>Donators receive permanent recognition in our Hall of Heroes and exclusive discord roles that persist across all seasons.</p>
                        </div>
                        <div className="benefit-side-icon-container">
                            <span className="material-symbols-outlined benefit-side-icon">stars</span>
                        </div>
                    </div>
                </section>

                {/* Rank Pricing Grid */}
                <div className="rank-header">
                    <h2 className="rank-title">Select Your Authority</h2>
                    <div className="rank-divider"></div>
                </div>

                <section className="pricing-grid">
                    {/* Nova Rank */}
                    <div className="glass-panel rank-card">
                        <span className="coordinate-label absolute top-4 left-4">RANK_LVL // 01</span>
                        <div className="rank-card-header">
                            <h3 className="rank-name secondary">Nova</h3>
                            <div className="rank-price-container">
                                <span className="rank-currency">$</span>
                                <span className="rank-price">15</span>
                                <span className="rank-period">/mo</span>
                            </div>
                        </div>
                        <ul className="rank-features">
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon secondary">check_circle</span>
                                <span className="feature-text">Nova Prefix & Color</span>
                            </li>
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon secondary">check_circle</span>
                                <span className="feature-text">3x Basic Reward Keys</span>
                            </li>
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon secondary">check_circle</span>
                                <span className="feature-text">+2 Home Waypoints</span>
                            </li>
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon secondary">check_circle</span>
                                <span className="feature-text">Priority Login Queue</span>
                            </li>
                        </ul>
                        <button className="btn-buy btn-buy-secondary">
                            Acquire Rank
                        </button>
                    </div>

                    {/* Astral Rank (Featured) */}
                    <div className="glass-panel rank-card featured">
                        <div className="popular-badge">Most Popular</div>
                        <span className="coordinate-label absolute top-4 left-4">RANK_LVL // 02</span>
                        <div className="rank-card-header">
                            <h3 className="rank-name primary">Astral</h3>
                            <div className="rank-price-container">
                                <span className="rank-currency">$</span>
                                <span className="rank-price">35</span>
                                <span className="rank-period">/mo</span>
                            </div>
                        </div>
                        <ul className="rank-features">
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon primary">verified</span>
                                <span className="feature-text">Astral Animated Tag</span>
                            </li>
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon primary">verified</span>
                                <span className="feature-text">10x Astral Reward Keys</span>
                            </li>
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon primary">verified</span>
                                <span className="feature-text">Infinite Home Waypoints</span>
                            </li>
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon primary">verified</span>
                                <span className="feature-text">Flight Access (Hubs)</span>
                            </li>
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon primary">verified</span>
                                <span className="feature-text">Custom Nickname</span>
                            </li>
                        </ul>
                        <button className="btn-buy btn-buy-primary">
                            Acquire Rank
                        </button>
                    </div>

                    {/* Celestial Rank */}
                    <div className="glass-panel rank-card">
                        <span className="coordinate-label absolute top-4 left-4">RANK_LVL // 03</span>
                        <div className="rank-card-header">
                            <h3 className="rank-name tertiary">Celestial</h3>
                            <div className="rank-price-container">
                                <span className="rank-currency">$</span>
                                <span className="rank-price">75</span>
                                <span className="rank-period">/mo</span>
                            </div>
                        </div>
                        <ul className="rank-features">
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon tertiary">workspace_premium</span>
                                <span className="feature-text">Divine Prefix & Effects</span>
                            </li>
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon tertiary">workspace_premium</span>
                                <span className="feature-text">25x Cosmic Reward Keys</span>
                            </li>
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon tertiary">workspace_premium</span>
                                <span className="feature-text">Reserved Private Channel</span>
                            </li>
                            <li className="feature-item">
                                <span className="material-symbols-outlined feature-icon tertiary">workspace_premium</span>
                                <span className="feature-text">Bypass All Cooldowns</span>
                            </li>
                        </ul>
                        <button className="btn-buy btn-buy-tertiary">
                            Buy Now
                        </button>
                    </div>
                </section>

                {/* Stats Grid */}
                <section className="stats-section">
                    <div className="glass-panel stat-box">
                        <span className="stat-value primary">2,400+</span>
                        <span className="stat-label">Active Citizens</span>
                    </div>
                    <div className="glass-panel stat-box bordered">
                        <span className="stat-value tertiary">152</span>
                        <span className="stat-label">Celestial Lords</span>
                    </div>
                    <div className="glass-panel stat-box">
                        <span className="stat-value secondary">99.9%</span>
                        <span className="stat-label">Core Stability</span>
                    </div>
                    <div className="glass-panel stat-box">
                        <span className="stat-value white">4.8/5</span>
                        <span className="stat-label">User Rating</span>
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
                    <p className="footer-copyright">
                        © 2024 PetraDoxAstralis. Celestial Authority Administered.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Store;
