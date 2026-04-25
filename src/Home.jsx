import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home-container">
            <style>{`
                /* Base styles */
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;900&family=Manrope:wght@300;400;500;600;700;800&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

                .home-container {
                    font-family: 'Manrope', sans-serif;
                    background-color: #0d0d18;
                    background-image: 
                        radial-gradient(circle at 50% 50%, rgba(75, 0, 130, 0.15) 0%, transparent 50%),
                        radial-gradient(circle at 10% 10%, rgba(30, 55, 170, 0.1) 0%, transparent 30%);
                    color: #e3e0f1;
                    min-height: 100vh;
                    font-size: 16px;
                    line-height: 1.5;
                    overflow-x: hidden;
                }

                .home-container *::selection {
                    background-color: #4b0082;
                    color: #ddb7ff;
                }

                .starfield {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-image: radial-gradient(white 1px, transparent 1px);
                    background-size: 100px 100px;
                    opacity: 0.05;
                    z-index: -1;
                }

                .glass-card {
                    background: rgba(255, 255, 255, 0.03);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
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

                .nav-left {
                    display: flex;
                    align-items: center;
                    gap: 3rem;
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
                    font-family: 'Space Grotesk', sans-serif;
                    letter-spacing: 0.05em;
                    text-transform: uppercase;
                    font-size: 0.75rem;
                    font-weight: 700;
                }

                @media (min-width: 768px) {
                    .nav-links {
                        display: flex;
                    }
                }

                .nav-link {
                    color: #cbd5e1;
                    text-decoration: none;
                    transition: color 0.2s;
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
                    border: 1px solid rgba(221, 183, 255, 0.3);
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .play-btn:hover {
                    background-color: rgba(221, 183, 255, 0.2);
                }
                .play-btn:active {
                    transform: scale(0.95);
                }

                .main-content {
                    padding-top: 5rem;
                }

                /* Hero Section */
                .hero-section {
                    position: relative;
                    min-height: 870px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    overflow: hidden;
                    padding: 0 2rem;
                }

                .hero-bg-glow {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 800px;
                    height: 800px;
                    background-color: rgba(221, 183, 255, 0.1);
                    border-radius: 50%;
                    filter: blur(120px);
                    z-index: 0;
                }

                .hero-content {
                    position: relative;
                    z-index: 10;
                    max-width: 1280px;
                    width: 100%;
                    text-align: center;
                }

                .season-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.5rem 1rem;
                    border-radius: 9999px;
                    margin-bottom: 2rem;
                    border: 1px solid rgba(233, 196, 0, 0.2);
                }

                .season-dot {
                    width: 0.5rem;
                    height: 0.5rem;
                    border-radius: 50%;
                    background-color: #e9c400;
                    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
                }

                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: .5; }
                }

                .season-text {
                    color: #e9c400;
                    font-size: 10px;
                    text-transform: uppercase;
                    font-family: 'Space Grotesk', sans-serif;
                    letter-spacing: 0.1em;
                    font-weight: 700;
                }

                .hero-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 48px;
                    line-height: 1.1;
                    letter-spacing: -0.02em;
                    font-weight: 700;
                    margin-bottom: 1.5rem;
                    max-width: 56rem;
                    margin-left: auto;
                    margin-right: auto;
                }

                @media (min-width: 768px) {
                    .hero-title {
                        font-size: 84px;
                    }
                }

                .text-gradient {
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: linear-gradient(to right, #ddb7ff, #ba7ef4, #bfc2ff);
                }

                .hero-desc {
                    font-family: 'Manrope', sans-serif;
                    font-size: 18px;
                    line-height: 1.6;
                    color: #cec3d3;
                    max-width: 42rem;
                    margin: 0 auto 3rem auto;
                }

                .hero-actions {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 1.5rem;
                }

                @media (min-width: 768px) {
                    .hero-actions {
                        flex-direction: row;
                    }
                }

                .btn-primary {
                    padding: 1.25rem 2.5rem;
                    background-color: #ddb7ff;
                    color: #4a0080;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 32px;
                    font-weight: 600;
                    border-radius: 0.75rem;
                    box-shadow: 0 0 40px rgba(221,183,255,0.3);
                    border: none;
                    cursor: pointer;
                    transition: transform 0.3s;
                }

                .btn-primary:hover {
                    transform: scale(1.05);
                }

                .ip-card {
                    padding: 1.25rem 2rem;
                    border-radius: 0.75rem;
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    border: 1px solid rgba(255,255,255,0.1);
                    cursor: pointer;
                    transition: border-color 0.3s;
                }

                .ip-card:hover {
                    border-color: rgba(221, 183, 255, 0.5);
                }

                .ip-label {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 0.1em;
                    color: #cec3d3;
                    text-transform: uppercase;
                }

                .ip-address {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 24px;
                    font-weight: 500;
                    color: white;
                    letter-spacing: 0.1em;
                }

                .ip-icon {
                    color: #ddb7ff;
                    transition: transform 0.3s;
                }

                .ip-card:hover .ip-icon {
                    transform: rotate(12deg);
                }

                /* Stats Section */
                .section-container {
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 80px 2rem;
                }

                .stats-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 24px;
                }

                @media (min-width: 768px) {
                    .stats-grid {
                        grid-template-columns: repeat(3, 1fr);
                    }
                }

                .stat-card {
                    padding: 24px;
                    border-radius: 0.5rem;
                    position: relative;
                    overflow: hidden;
                    transition: border-color 0.3s;
                }

                .stat-id {
                    position: absolute;
                    top: 1rem;
                    left: 1rem;
                    font-size: 10px;
                    font-family: 'Space Grotesk', sans-serif;
                    color: rgba(255,255,255,0.2);
                }

                .stat-content {
                    margin-top: 1rem;
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                .stat-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-end;
                }

                .stat-label {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    color: #cec3d3;
                    text-transform: uppercase;
                    margin-bottom: 0.25rem;
                }

                .stat-value {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 32px;
                    font-weight: 600;
                    color: white;
                    margin: 0;
                }

                .stat-value.tertiary {
                    color: #e9c400;
                }

                .stat-icon {
                    font-size: 2.25rem;
                    color: #ddb7ff;
                }

                .stat-icon.tertiary {
                    color: #e9c400;
                }

                .progress-bar-bg {
                    width: 100%;
                    height: 0.375rem;
                    background-color: rgba(255,255,255,0.05);
                    border-radius: 9999px;
                    overflow: hidden;
                }

                .progress-bar-fill {
                    height: 100%;
                    background-image: linear-gradient(to right, #ddb7ff, #bfc2ff);
                    width: 72%;
                    box-shadow: 0 0 10px rgba(221,183,255,0.5);
                }

                .stat-footer-text {
                    font-size: 10px;
                    font-family: 'Space Grotesk', sans-serif;
                    color: #cec3d3;
                    text-transform: uppercase;
                    margin: 0;
                }

                .stat-footer-text.tertiary {
                    color: #e9c400;
                }

                .network-bars {
                    display: flex;
                    align-items: flex-end;
                    gap: 0.25rem;
                    height: 2rem;
                }

                .net-bar {
                    width: 0.25rem;
                    border-radius: 9999px;
                }

                .net-bar-dim { background-color: rgba(233, 196, 0, 0.2); }
                .net-bar-solid { background-color: #e9c400; }
                
                .net-bar:nth-child(1) { height: 0.75rem; }
                .net-bar:nth-child(2) { height: 1.25rem; }
                .net-bar:nth-child(3) { height: 2rem; }
                .net-bar:nth-child(4) { height: 1.5rem; }
                .net-bar:nth-child(5) { height: 1.75rem; }
                .net-bar:nth-child(6) { height: 1.25rem; }
                .net-bar:nth-child(7) { height: 2rem; }

                .event-badge-container {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }

                .event-badge {
                    padding: 0.125rem 0.5rem;
                    background-color: #4b0082;
                    color: #ddb7ff;
                    font-size: 10px;
                    font-family: 'Space Grotesk', sans-serif;
                    border-radius: 0.125rem;
                    text-transform: uppercase;
                }

                .event-desc {
                    font-size: 0.75rem;
                    color: #cec3d3;
                    margin: 0;
                }

                .stat-card.event-card {
                    border-color: rgba(221, 183, 255, 0.2);
                }

                /* News Section */
                .section-header {
                    display: flex;
                    align-items: flex-end;
                    justify-content: space-between;
                    margin-bottom: 3rem;
                }

                .section-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 48px;
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                    letter-spacing: -0.02em;
                    margin-top: 0;
                }

                .section-subtitle {
                    color: #cec3d3;
                    margin: 0;
                }

                .view-all-btn {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    color: #ddb7ff;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    background: none;
                    border: none;
                    cursor: pointer;
                    text-transform: uppercase;
                    transition: transform 0.3s;
                }

                .view-all-btn:hover {
                    transform: translateX(0.5rem);
                }

                .news-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 24px;
                }

                @media (min-width: 768px) {
                    .news-grid {
                        grid-template-columns: repeat(4, 1fr);
                        grid-template-rows: repeat(2, 1fr);
                        height: 600px;
                    }
                }

                .news-card-main {
                    border-radius: 0.75rem;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    position: relative;
                }

                @media (min-width: 768px) {
                    .news-card-main {
                        grid-column: span 2;
                        grid-row: span 2;
                    }
                }

                .img-container {
                    overflow: hidden;
                }

                .news-card-main .img-container {
                    height: 75%;
                }

                .news-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.7s;
                }

                .news-card-main:hover .news-img, .news-card-secondary:hover .news-img {
                    transform: scale(1.05);
                }

                .news-content {
                    padding: 24px;
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-end;
                    position: relative;
                }

                .news-gradient-border {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 0.25rem;
                    background-image: linear-gradient(to right, #ddb7ff, #bfc2ff);
                }

                .news-tag {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 10px;
                    text-transform: uppercase;
                    margin-bottom: 0.5rem;
                }

                .news-tag.tertiary { color: #e9c400; }
                .news-tag.primary { color: #ddb7ff; }

                .news-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 32px;
                    font-weight: 600;
                    margin-bottom: 1rem;
                    line-height: 1.2;
                    transition: color 0.3s;
                    margin-top: 0;
                }

                .news-card-main:hover .news-title {
                    color: #ddb7ff;
                }

                .news-desc {
                    color: #cec3d3;
                    margin: 0;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                .news-card-secondary {
                    border-radius: 0.75rem;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                }

                @media (min-width: 768px) {
                    .news-card-secondary {
                        grid-column: span 2;
                        flex-direction: row;
                    }
                }

                .news-card-secondary .img-container {
                    height: 200px;
                }

                @media (min-width: 768px) {
                    .news-card-secondary .img-container {
                        width: 33.333%;
                        height: auto;
                    }
                }

                .news-card-secondary .news-content {
                    justify-content: center;
                }

                .news-card-secondary .news-title {
                    font-size: 24px;
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                }

                .news-card-secondary .news-desc {
                    font-size: 14px;
                    margin-bottom: 1rem;
                }

                .btn-link {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    color: white;
                    text-transform: uppercase;
                    background: none;
                    border: none;
                    border-bottom: 1px solid rgba(255,255,255,0.2);
                    padding: 0 0 0.25rem 0;
                    cursor: pointer;
                    transition: border-color 0.3s;
                    align-self: flex-start;
                }

                .btn-link:hover {
                    border-color: #ddb7ff;
                }

                .news-card-tertiary {
                    border-radius: 0.75rem;
                    padding: 24px;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    transition: border-color 0.3s;
                }

                .news-card-tertiary:hover {
                    border-color: rgba(233, 196, 0, 0.4);
                }

                .news-card-tertiary.hover-primary:hover {
                    border-color: rgba(221, 183, 255, 0.4);
                }

                .tertiary-icon {
                    font-size: 1.5rem;
                    margin-bottom: 1rem;
                }

                .tertiary-icon.tertiary { color: #e9c400; }
                .tertiary-icon.primary { color: #ddb7ff; }

                .tertiary-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 20px;
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                    margin-top: 0;
                }

                .tertiary-desc {
                    font-size: 12px;
                    color: #cec3d3;
                    margin: 0;
                }

                /* CTA Section */
                .cta-card {
                    position: relative;
                    border-radius: 1rem;
                    overflow: hidden;
                    padding: 80px 3rem;
                    text-align: center;
                    border: 1px solid rgba(255,255,255,0.05);
                }

                .cta-bg {
                    position: absolute;
                    inset: 0;
                    background-image: linear-gradient(to top right, rgba(221,183,255,0.1), transparent, rgba(233,196,0,0.05));
                }

                .cta-content {
                    position: relative;
                    z-index: 10;
                    max-width: 42rem;
                    margin: 0 auto;
                }

                .cta-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 48px;
                    font-weight: 700;
                    margin-bottom: 1.5rem;
                    margin-top: 0;
                }

                .cta-desc {
                    font-size: 18px;
                    color: #cec3d3;
                    margin-bottom: 2.5rem;
                }

                .cta-actions {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 1rem;
                }

                .btn-white {
                    padding: 0.75rem 2rem;
                    background-color: white;
                    color: #12121d;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    border-radius: 0.5rem;
                    text-transform: uppercase;
                    border: none;
                    cursor: pointer;
                    transition: background-color 0.3s;
                }

                .btn-white:hover {
                    background-color: #ddb7ff;
                }

                .btn-outline {
                    padding: 0.75rem 2rem;
                    background: transparent;
                    color: white;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    border-radius: 0.5rem;
                    text-transform: uppercase;
                    border: 1px solid rgba(255,255,255,0.2);
                    cursor: pointer;
                    transition: border-color 0.3s;
                }

                .btn-outline:hover {
                    border-color: white;
                }

                /* Footer */
                .footer {
                    width: 100%;
                    padding: 3rem 0;
                    margin-top: 5rem;
                    background-color: #020617;
                    border-top: 1px solid rgba(99, 102, 241, 0.2);
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 0.875rem;
                    color: #94a3b8;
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

                .footer-logo-area {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.5rem;
                }

                @media (min-width: 768px) {
                    .footer-logo-area {
                        align-items: flex-start;
                    }
                }

                .footer-logo {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #6366f1;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    margin: 0;
                }

                .footer-copyright {
                    margin: 0;
                }

                .footer-links {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 2rem;
                }

                .footer-link {
                    color: #64748b;
                    text-decoration: none;
                    transition: all 0.3s;
                }

                .footer-link:hover {
                    color: #a5b4fc;
                    transform: translateY(-2px);
                }

                .footer-social {
                    display: flex;
                    gap: 1rem;
                }

                .social-icon {
                    width: 2rem;
                    height: 2rem;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 1px solid rgba(255,255,255,0.1);
                    cursor: pointer;
                    transition: border-color 0.3s;
                }

                .social-icon:hover {
                    border-color: #ddb7ff;
                }

                .social-icon span {
                    font-size: 0.875rem;
                }
            `}</style>

            <div className="starfield"></div>

            <nav className="navbar">
                <div className="nav-container">
                    <div className="nav-left">
                        <a href="#" className="logo">PetraDoxAstralis</a>
                        <div className="nav-links">
                            <Link to="/" className="nav-link active">Home</Link>
                            <Link to="/forum" className="nav-link">Forum</Link>
                            <Link to="/staff" className="nav-link">Staff</Link>
                            <Link to="/store" className="nav-link">Store</Link>
                            <Link to="/support" className="nav-link">Support</Link>
                            <Link to="/rules" className="nav-link">Rules</Link>
                            <Link to="/punishments" className="nav-link">Punishments</Link>
                        </div>
                    </div>
                    <button className="play-btn">Play Now</button>
                </div>
            </nav>

            <main className="main-content">
                {/* Hero Section */}
                <section className="hero-section">
                    <div className="hero-bg-glow"></div>
                    <div className="hero-content">
                        <div className="glass-card season-badge">
                            <span className="season-dot"></span>
                            <span className="season-text">Season 4: Celestial Uprising Now Live</span>
                        </div>
                        <h1 className="hero-title">
                            Forge Your Destiny in the <span className="text-gradient">Astral Void</span>
                        </h1>
                        <p className="hero-desc">
                            Experience the ultimate competitive Minecraft community. Advanced progression, celestial-themed realms, and professional administration.
                        </p>
                        <div className="hero-actions">
                            <button className="btn-primary">Join Now</button>
                            <div className="ip-card glass-card">
                                <span className="ip-label">Server IP</span>
                                <span className="ip-address">PLAY.PETRADOX.NET</span>
                                <span className="material-symbols-outlined ip-icon" data-icon="content_copy">content_copy</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats & Server Load */}
                <section className="section-container">
                    <div className="stats-grid">
                        <div className="stat-card glass-card">
                            <span className="stat-id">CORE::STATUS_01</span>
                            <div className="stat-content">
                                <div className="stat-header">
                                    <div>
                                        <p className="stat-label">Live Players</p>
                                        <h3 className="stat-value">1,482</h3>
                                    </div>
                                    <span className="material-symbols-outlined stat-icon" data-icon="groups">groups</span>
                                </div>
                                <div className="progress-bar-bg">
                                    <div className="progress-bar-fill"></div>
                                </div>
                                <p className="stat-footer-text">72% SERVER CAPACITY REACHED</p>
                            </div>
                        </div>

                        <div className="stat-card glass-card">
                            <span className="stat-id">CORE::STATS_02</span>
                            <div className="stat-content">
                                <div className="stat-header">
                                    <div>
                                        <p className="stat-label">Network Latency</p>
                                        <h3 className="stat-value tertiary">24 MS</h3>
                                    </div>
                                    <span className="material-symbols-outlined stat-icon tertiary" data-icon="speed">speed</span>
                                </div>
                                <div className="network-bars">
                                    <div className="net-bar net-bar-dim"></div>
                                    <div className="net-bar net-bar-dim"></div>
                                    <div className="net-bar net-bar-solid"></div>
                                    <div className="net-bar net-bar-solid"></div>
                                    <div className="net-bar net-bar-solid"></div>
                                    <div className="net-bar net-bar-solid"></div>
                                    <div className="net-bar net-bar-solid"></div>
                                </div>
                                <p className="stat-footer-text tertiary">OPTIMAL CONNECTION STRENGTH</p>
                            </div>
                        </div>

                        <div className="stat-card glass-card event-card">
                            <span className="stat-id">CORE::INFO_03</span>
                            <div className="stat-content">
                                <div className="stat-header">
                                    <div>
                                        <p className="stat-label">Next Drop</p>
                                        <h3 className="stat-value">02:44:11</h3>
                                    </div>
                                    <span className="material-symbols-outlined stat-icon" data-icon="stars" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
                                </div>
                                <div className="event-badge-container">
                                    <span className="event-badge">LEGENDARY</span>
                                    <p className="event-desc">Astral Meteor Crash Event</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* News Section */}
                <section className="section-container">
                    <div className="section-header">
                        <div>
                            <h2 className="section-title">Celestial Logs</h2>
                            <p className="section-subtitle">Latest developments from the PetraDox high command.</p>
                        </div>
                        <button className="view-all-btn">
                            View All Updates <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span>
                        </button>
                    </div>
                    
                    <div className="news-grid">
                        <div className="news-card-main glass-card">
                            <div className="img-container">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCY1TxpspcUMu_85dzYufnBj4RlrEV54rrHQtSjPVFukjMtB624r9dsPGlqPQIBdMJ7Fn6JOlOg3YuFdgBZdh2l4RxV8_p_0e4OigRLFG9XstovTP8mza0moQaZDKIA2rxpFoUNfrvmaSkkDoTrMCDfAQayML-ZiXBg3SSN9GZlk8Nu3DFLtLokK-7y5TdSx2L7v2WqsHojUrP_2uDN-0biIrEn88k9BHtMavdbO9JbowNiBo7NkZ6vvxG5hKgMJJnmip5W9J4cHJI" alt="Nebula concept art" className="news-img" />
                            </div>
                            <div className="news-content">
                                <div className="news-gradient-border"></div>
                                <span className="news-tag tertiary">Patch 4.2.0 • Featured Update</span>
                                <h3 className="news-title">The Voidstalker Vanguard Update</h3>
                                <p className="news-desc">New celestial abilities, void-touched armor sets, and the opening of the Astraeus Gateway. Discover what lies beyond the veil.</p>
                            </div>
                        </div>

                        <div className="news-card-secondary glass-card">
                            <div className="img-container">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwTKnoiR3ehBe6DWpQGjKSisYQ2CW1c8tYnDU1QoGAL3RsmtLcnAPY3fX8AxTGAsaMr-API-TbQcuTy38xEIhJj0_FeRqJRFoSnvHpDBwNzdHnt6eg0MSpH9XJhdzl5osnMeAzJrxa2STJDWWB7W0zJkPCF1BEhPotL29UW9LC7XrYNvLGVftr0V-2yKrm83UIlghX4osQwxllxHfrdOn-FAIQKG4VqzzD1jt3z6YmSSUCNRlUZm3uLckoke1eKExPvxZ_6bMq70o" alt="Command center" className="news-img" />
                            </div>
                            <div className="news-content">
                                <span className="news-tag primary">Community Hub</span>
                                <h3 className="news-title">New Staff Applications Open</h3>
                                <p className="news-desc">Join the Celestial Authority. We're looking for dedicated moderators for the new realm.</p>
                                <button className="btn-link">Apply Now</button>
                            </div>
                        </div>

                        <div className="news-card-tertiary glass-card">
                            <div>
                                <span className="material-symbols-outlined tertiary-icon tertiary" data-icon="shopping_cart" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_cart</span>
                                <h4 className="tertiary-title">Seasonal Shop Refresh</h4>
                            </div>
                            <p className="tertiary-desc">Limited edition Astraeus cosmetic sets are now available in the store.</p>
                        </div>

                        <div className="news-card-tertiary glass-card hover-primary">
                            <div>
                                <span className="material-symbols-outlined tertiary-icon primary" data-icon="emoji_events" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
                                <h4 className="tertiary-title">Monthly Top Voters</h4>
                            </div>
                            <p className="tertiary-desc">Congratulating our top 5 voters this month. Rewards have been distributed.</p>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="section-container">
                    <div className="cta-card glass-card">
                        <div className="cta-bg"></div>
                        <div className="cta-content">
                            <h2 className="cta-title">Ready to Ascend?</h2>
                            <p className="cta-desc">Connect with thousands of players and define your legacy in the most ambitious community ever built.</p>
                            <div className="cta-actions">
                                <button className="btn-white">Join Discord</button>
                                <button className="btn-outline glass-card">Explore Wiki</button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-container">
                    <div className="footer-logo-area">
                        <h2 className="footer-logo">PetraDoxAstralis</h2>
                        <p className="footer-copyright">© 2024 PetraDoxAstralis. Celestial Authority Administered.</p>
                    </div>
                    <div className="footer-links">
                        <a href="#" className="footer-link">Discord</a>
                        <a href="#" className="footer-link">Twitter</a>
                        <a href="#" className="footer-link">Wiki</a>
                        <a href="#" className="footer-link">Punishments</a>
                        <a href="#" className="footer-link">Status</a>
                    </div>
                    <div className="footer-social">
                        <div className="social-icon glass-card">
                            <span className="material-symbols-outlined" data-icon="language">language</span>
                        </div>
                        <div className="social-icon glass-card">
                            <span className="material-symbols-outlined" data-icon="shield">shield</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
