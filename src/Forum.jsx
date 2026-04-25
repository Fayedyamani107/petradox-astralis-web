import React from 'react';
import { Link } from 'react-router-dom';

const Forum = () => {
    return (
        <div className="forum-container">
            <style>{`
                /* Base styles */
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;900&family=Manrope:wght@300;400;500;600;700&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

                .forum-container {
                    font-family: 'Manrope', sans-serif;
                    background-color: #12121d;
                    background-image: 
                        radial-gradient(circle at 20% 30%, rgba(75, 0, 130, 0.15) 0%, transparent 40%),
                        radial-gradient(circle at 80% 70%, rgba(31, 25, 148, 0.15) 0%, transparent 40%);
                    background-attachment: fixed;
                    color: #e3e0f1;
                    min-height: 100vh;
                    font-size: 16px;
                    line-height: 1.5;
                    overflow-x: hidden;
                }

                .forum-container *::selection {
                    background-color: #4b0082;
                    color: #ddb7ff;
                }

                .material-symbols-outlined {
                    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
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

                .nav-link:active {
                    transform: scale(0.95);
                }

                .nav-link.active {
                    color: #818cf8;
                    border-bottom: 2px solid #6366f1;
                    padding-bottom: 0.25rem;
                }

                .play-btn {
                    background-color: #4f46e5;
                    color: white;
                    padding: 0.5rem 1.5rem;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    border: none;
                    cursor: pointer;
                    transition: all 0.3s;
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

                /* Forum Header */
                .forum-header-container {
                    display: flex;
                    flex-direction: column;
                    gap: 2rem;
                    margin-bottom: 3rem;
                }

                @media (min-width: 768px) {
                    .forum-header-container {
                        flex-direction: row;
                        align-items: flex-end;
                        justify-content: space-between;
                    }
                }

                .portal-label {
                    color: #ddb7ff;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    margin-bottom: 0.5rem;
                    display: block;
                }

                .forum-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 48px;
                    font-weight: 700;
                    color: white;
                    margin-top: 0;
                    margin-bottom: 0;
                    line-height: 1.1;
                    letter-spacing: -0.02em;
                }

                .forum-desc {
                    font-size: 18px;
                    color: #cec3d3;
                    max-width: 42rem;
                    margin-top: 0.5rem;
                    margin-bottom: 0;
                }

                .search-container {
                    position: relative;
                    width: 100%;
                }

                @media (min-width: 768px) {
                    .search-container {
                        width: 24rem;
                    }
                }

                .search-input {
                    width: 100%;
                    background-color: #1b1a26;
                    border: none;
                    border-bottom: 2px solid #4c4451;
                    color: #e3e0f1;
                    padding: 0.75rem 1rem;
                    outline: none;
                    transition: all 0.3s;
                    box-sizing: border-box;
                    font-family: 'Manrope', sans-serif;
                }

                .search-input:focus {
                    border-bottom-color: #e9c400;
                }

                .search-input::placeholder {
                    color: #978d9d;
                }

                .search-icon {
                    position: absolute;
                    right: 1rem;
                    top: 0.75rem;
                    color: #978d9d;
                }

                /* Categories List */
                .categories-list {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }

                .category-item {
                    background-color: rgba(255, 255, 255, 0.05);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    gap: 2rem;
                    transition: all 0.3s;
                    position: relative;
                    overflow: hidden;
                }

                @media (min-width: 768px) {
                    .category-item {
                        flex-direction: row;
                        align-items: center;
                    }
                }

                .category-item:hover {
                    background-color: rgba(255, 255, 255, 0.1);
                    border-color: rgba(221, 183, 255, 0.3);
                }

                .coord-label {
                    position: absolute;
                    top: 0.5rem;
                    left: 0.5rem;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 10px;
                    color: rgba(221, 183, 255, 0.4);
                    letter-spacing: 0.2em;
                }

                .category-icon-box {
                    width: 4rem;
                    height: 4rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    margin-top: 1rem;
                }

                @media (min-width: 768px) {
                    .category-icon-box {
                        margin-top: 0;
                    }
                }

                .bg-primary-cont { background-color: #4b0082; }
                .bg-secondary-cont { background-color: #3037aa; }
                .bg-surface-cont { background-color: #343440; }
                .bg-error-cont { background-color: rgba(147, 0, 10, 0.3); }

                .icon-primary { color: #ddb7ff; }
                .icon-secondary { color: #bfc2ff; }
                .icon-surface { color: #cec3d3; }
                .icon-error { color: #ffb4ab; }

                .category-info {
                    flex-grow: 1;
                }

                .category-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 24px;
                    font-weight: 500;
                    color: white;
                    margin-top: 0;
                    margin-bottom: 0.25rem;
                }

                .category-desc {
                    color: #cec3d3;
                    margin: 0;
                }

                .category-stats {
                    display: flex;
                    gap: 3rem;
                    flex-shrink: 0;
                    text-align: center;
                }

                @media (min-width: 768px) {
                    .category-stats {
                        text-align: right;
                    }
                }

                .stat-num {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 24px;
                    font-weight: 500;
                    color: white;
                    margin-bottom: 0.125rem;
                }

                .stat-lbl {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 10px;
                    color: #978d9d;
                    font-weight: 700;
                    letter-spacing: 0.1em;
                }

                .latest-post {
                    display: none;
                    width: 16rem;
                    border-left: 1px solid rgba(255, 255, 255, 0.1);
                    padding-left: 1.5rem;
                }

                @media (min-width: 768px) {
                    .latest-post {
                        display: block;
                    }
                }

                .latest-label {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 10px;
                    font-weight: 700;
                    letter-spacing: 0.1em;
                    margin-bottom: 0.5rem;
                    text-transform: uppercase;
                }

                .lbl-tertiary { color: #e9c400; }
                .lbl-secondary { color: #bfc2ff; }
                .lbl-error { color: #ffb4ab; }
                .lbl-surface { color: #cec3d3; }

                .latest-title {
                    font-size: 14px;
                    color: white;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    margin-bottom: 0.25rem;
                }

                .latest-meta {
                    font-size: 10px;
                    color: #978d9d;
                }

                .text-primary-color { color: #ddb7ff; }

                /* Secondary Layout */
                .secondary-layout {
                    margin-top: 5rem;
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 2rem;
                }

                @media (min-width: 1024px) {
                    .secondary-layout {
                        grid-template-columns: repeat(3, 1fr);
                    }
                }

                .recent-transmissions {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }

                @media (min-width: 1024px) {
                    .recent-transmissions {
                        grid-column: span 2;
                    }
                }

                .section-header-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 24px;
                    font-weight: 500;
                    color: white;
                    border-left: 4px solid #ddb7ff;
                    padding-left: 1rem;
                    margin-top: 0;
                    margin-bottom: 1rem;
                }

                .feed-list {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                .feed-item {
                    padding: 1rem;
                    background-color: #1b1a26;
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    display: flex;
                    align-items: flex-start;
                    gap: 1rem;
                }

                .feed-avatar {
                    width: 2.5rem;
                    height: 2.5rem;
                    border-radius: 50%;
                    object-fit: cover;
                }

                .feed-content {
                    flex-grow: 1;
                }

                .feed-action {
                    font-size: 14px;
                }

                .feed-bold-primary { color: #ddb7ff; font-weight: 700; }
                .feed-bold-secondary { color: #bfc2ff; font-weight: 700; }
                .feed-target { color: white; }

                .feed-quote {
                    font-size: 12px;
                    color: #978d9d;
                    margin-top: 0.25rem;
                    margin-bottom: 0;
                }

                .feed-meta {
                    font-size: 10px;
                    color: #cec3d3;
                    margin-top: 0.5rem;
                    text-transform: uppercase;
                }

                /* Aside section */
                .aside-container {
                    display: flex;
                    flex-direction: column;
                    gap: 2rem;
                }

                .stats-panel {
                    padding: 1.5rem;
                    background-color: #1f1e2a;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    position: relative;
                    overflow: hidden;
                }

                .stats-glow {
                    position: absolute;
                    right: -2rem;
                    top: -2rem;
                    width: 6rem;
                    height: 6rem;
                    background-color: rgba(233, 196, 0, 0.1);
                    filter: blur(24px);
                    border-radius: 50%;
                }

                .panel-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    color: #e9c400;
                    letter-spacing: 0.1em;
                    margin-bottom: 1rem;
                    margin-top: 0;
                }

                .stats-row-group {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                .stat-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .stat-row-label {
                    color: #978d9d;
                    font-size: 14px;
                }

                .stat-row-val {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 24px;
                    color: white;
                }

                .stat-row-val.secondary { color: #bfc2ff; }
                .stat-row-val.primary-sm { font-size: 14px; color: #ddb7ff; font-weight: 700; }

                .server-status-box {
                    margin-top: 1.5rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.05);
                }

                .status-header {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    margin-bottom: 0.5rem;
                }

                .status-dot-green {
                    width: 0.5rem;
                    height: 0.5rem;
                    border-radius: 50%;
                    background-color: #22c55e;
                    box-shadow: 0 0 8px rgba(34,197,94,0.6);
                }

                .status-label {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 10px;
                    font-weight: 700;
                    color: #e3e0f1;
                    letter-spacing: 0.1em;
                }

                .status-bar-bg {
                    width: 100%;
                    background-color: #343440;
                    height: 0.25rem;
                    overflow: hidden;
                }

                .status-bar-fill {
                    height: 100%;
                    background-image: linear-gradient(to right, #bfc2ff, #ddb7ff);
                    width: 92%;
                }

                /* Sponsor Panel */
                .sponsor-panel {
                    padding: 1.5rem;
                    background-color: rgba(75, 0, 130, 0.2);
                    border: 1px solid rgba(221, 183, 255, 0.2);
                }

                .sponsor-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    color: #ddb7ff;
                    letter-spacing: 0.1em;
                    margin-bottom: 0.75rem;
                    margin-top: 0;
                }

                .sponsor-img-container {
                    aspect-ratio: 16 / 9;
                    width: 100%;
                    background-color: rgba(0, 0, 0, 0.4);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    margin-bottom: 1rem;
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    overflow: hidden;
                }

                .sponsor-img {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    opacity: 0.5;
                    filter: grayscale(100%);
                    transition: all 0.7s;
                }

                .sponsor-img-container:hover .sponsor-img {
                    filter: grayscale(0%);
                }

                .sponsor-text-overlay {
                    position: relative;
                    z-index: 10;
                    text-align: center;
                    padding: 1rem;
                }

                .sponsor-brand {
                    font-size: 12px;
                    color: white;
                    font-weight: 700;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                }

                .sponsor-sub {
                    font-size: 8px;
                    color: #ddb7ff;
                    margin-top: 0.25rem;
                }

                .sponsor-quote {
                    font-size: 12px;
                    color: #cec3d3;
                    font-style: italic;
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

                .footer-left {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.5rem;
                }

                @media (min-width: 768px) {
                    .footer-left {
                        align-items: flex-start;
                    }
                }

                .footer-logo {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #6366f1;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                }

                .footer-copyright {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 0.875rem;
                    color: #94a3b8;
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
            `}</style>

            {/* TopNavBar */}
            <header className="navbar">
                <div className="nav-container">
                    <div className="logo">
                        PetraDoxAstralis
                    </div>
                    <nav className="nav-links">
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/forum" className="nav-link active">Forum</Link>
                        <Link to="/staff" className="nav-link">Staff</Link>
                        <Link to="/store" className="nav-link">Store</Link>
                        <Link to="/support" className="nav-link">Support</Link>
                        <Link to="/rules" className="nav-link">Rules</Link>
                        <Link to="/punishments" className="nav-link">Punishments</Link>
                    </nav>
                    <div className="flex items-center gap-6">
                        <button className="play-btn">
                            Play Now
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="main-content">
                {/* Forum Header & Search */}
                <div className="forum-header-container">
                    <div>
                        <span className="portal-label">Community Portal</span>
                        <h1 className="forum-title">Central Forum</h1>
                        <p className="forum-desc">The digital nexus of PetraDoxAstralis. Connect, report, and stay informed on celestial developments.</p>
                    </div>
                    <div className="search-container">
                        <input className="search-input" placeholder="Search the galaxy..." type="text" />
                        <span className="material-symbols-outlined search-icon">search</span>
                    </div>
                </div>

                {/* Forum Categories Grid */}
                <div className="categories-list">
                    {/* Category Item 1: Announcements */}
                    <div className="category-item">
                        <div className="coord-label">COORD: 00-ANNC-ALPH</div>
                        <div className="category-icon-box bg-primary-cont">
                            <span className="material-symbols-outlined icon-primary" style={{fontVariationSettings: "'FILL' 1", fontSize: "2.25rem"}}>campaign</span>
                        </div>
                        <div className="category-info">
                            <h3 className="category-title">Announcements</h3>
                            <p className="category-desc">Critical updates, patch notes, and official broadcasts from the Celestial Authority.</p>
                        </div>
                        <div className="category-stats">
                            <div>
                                <div className="stat-num">124</div>
                                <div className="stat-lbl">THREADS</div>
                            </div>
                            <div>
                                <div className="stat-num">8.2k</div>
                                <div className="stat-lbl">POSTS</div>
                            </div>
                        </div>
                        <div className="latest-post">
                            <div className="latest-label lbl-tertiary">LATEST BROADCAST</div>
                            <div className="latest-title">The Void Awakening Patch...</div>
                            <div className="latest-meta">By <span className="text-primary-color">Admin_Atlas</span> • 2h ago</div>
                        </div>
                    </div>

                    {/* Category Item 2: Server Events */}
                    <div className="category-item">
                        <div className="coord-label">COORD: 01-EVNT-BETA</div>
                        <div className="category-icon-box bg-secondary-cont">
                            <span className="material-symbols-outlined icon-secondary" style={{fontVariationSettings: "'FILL' 1", fontSize: "2.25rem"}}>auto_awesome</span>
                        </div>
                        <div className="category-info">
                            <h3 className="category-title">Server Events</h3>
                            <p className="category-desc">Upcoming celestial gatherings, competitive tournaments, and community challenges.</p>
                        </div>
                        <div className="category-stats">
                            <div>
                                <div className="stat-num">89</div>
                                <div className="stat-lbl">THREADS</div>
                            </div>
                            <div>
                                <div className="stat-num">4.1k</div>
                                <div className="stat-lbl">POSTS</div>
                            </div>
                        </div>
                        <div className="latest-post">
                            <div className="latest-label lbl-secondary">ACTIVE EVENT</div>
                            <div className="latest-title">Nebula Star-Race Finals</div>
                            <div className="latest-meta">By <span className="text-primary-color">Event_Host</span> • 14h ago</div>
                        </div>
                    </div>

                    {/* Category Item 3: Bug Reports & Tech Support */}
                    <div className="category-item">
                        <div className="coord-label">COORD: 02-TECH-GAMA</div>
                        <div className="category-icon-box bg-surface-cont">
                            <span className="material-symbols-outlined icon-surface" style={{fontVariationSettings: "'FILL' 1", fontSize: "2.25rem"}}>terminal</span>
                        </div>
                        <div className="category-info">
                            <h3 className="category-title">Bug Reports & Tech Support</h3>
                            <p className="category-desc">Encountered an anomaly? Report technical malfunctions or seek optimization help.</p>
                        </div>
                        <div className="category-stats">
                            <div>
                                <div className="stat-num">342</div>
                                <div className="stat-lbl">THREADS</div>
                            </div>
                            <div>
                                <div className="stat-num">12k</div>
                                <div className="stat-lbl">POSTS</div>
                            </div>
                        </div>
                        <div className="latest-post">
                            <div className="latest-label lbl-error">TICKET PRIORITY: HIGH</div>
                            <div className="latest-title">Login Server Latency Issues</div>
                            <div className="latest-meta">By <span className="text-primary-color">User_09</span> • 5m ago</div>
                        </div>
                    </div>

                    {/* Category Item 4: Player Appeals & Reports */}
                    <div className="category-item">
                        <div className="coord-label">COORD: 03-JUDG-DELT</div>
                        <div className="category-icon-box bg-error-cont">
                            <span className="material-symbols-outlined icon-error" style={{fontVariationSettings: "'FILL' 1", fontSize: "2.25rem"}}>gavel</span>
                        </div>
                        <div className="category-info">
                            <h3 className="category-title">Player Appeals & Reports</h3>
                            <p className="category-desc">The High Court of PetraDox. File reports against rule-breakers or appeal sanctions.</p>
                        </div>
                        <div className="category-stats">
                            <div>
                                <div className="stat-num">512</div>
                                <div className="stat-lbl">THREADS</div>
                            </div>
                            <div>
                                <div className="stat-num">18k</div>
                                <div className="stat-lbl">POSTS</div>
                            </div>
                        </div>
                        <div className="latest-post">
                            <div className="latest-label lbl-surface">LAST VERDICT</div>
                            <div className="latest-title">Ban Appeal #29402 - Denied</div>
                            <div className="latest-meta">By <span className="text-primary-color">Judiciary_A</span> • 1h ago</div>
                        </div>
                    </div>
                </div>

                {/* Secondary Layout: Forum Stats / Activity */}
                <div className="secondary-layout">
                    <div className="recent-transmissions">
                        <h3 className="section-header-title">Recent Transmissions</h3>
                        <div className="feed-list">
                            {/* Activity Feed Items */}
                            <div className="feed-item">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYYJTPT7wFS4tu3IbB8KiTXcRMZI_IGEoekD6Z4Wd8tXCwzUNGkGqi5Gp56qBqgvKQ9vyXLAf7Dd5dKEFGIaE5Vi3uPNDG4-l5LpVJU_T0Pr2LSgQVibFcXx1ag7fGjpsjXnAPraJUe9C8zAoQedqy3h5xHOlG4eXhM8b5Hzo2rwlevdQpH6NZYfdfeqb9SIBrVFBYMSwpu-p433_Kqt4q0V1Ngb56EXkoOqkc5oM11DIoMfOS05ktQ-WS5XotE11J3pfTHFKO6SM" alt="Avatar" className="feed-avatar" />
                                <div className="feed-content">
                                    <div className="feed-action"><span className="feed-bold-primary">Xenon_Pulse</span> replied to <span className="feed-target">"Best Farming Spots?"</span></div>
                                    <p className="feed-quote">"The asteroid belt in sector 4 is definitely the most efficient right now..."</p>
                                    <div className="feed-meta">2 MINUTES AGO IN FORUM: GENERAL</div>
                                </div>
                            </div>

                            <div className="feed-item">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6WKSzUPuNfX9YGd7sktyg74D9u8JsgmtBUqVbP5Coi3INDh_UuL0RkROcGWK2JI62wdG-39cmdRMjOWBgJLpQ4vdUMGgIs96XWjaPIgwdm4PfyYJBKeA_ApSgXAW_AeHRUMlIZ0jmR2gp6zx4C6DcGZrtA_DE8bbgJovedEb6lqtJV2NIREvwvAgP7qNjb7cv-uC1_1g_g2BqCeKWJN7RjN9pMlhnlaWHP4ZoPaShItj7bEquAGPsZ4Kig8-7N-MtSseIwRy8ntI" alt="Avatar" className="feed-avatar" />
                                <div className="feed-content">
                                    <div className="feed-action"><span className="feed-bold-secondary">Mod_Luna</span> pinned <span className="feed-target">"Official Wiki Contributions Guide"</span></div>
                                    <p className="feed-quote">"We are looking for more editors to help catalog the new nebula variants."</p>
                                    <div className="feed-meta">15 MINUTES AGO IN FORUM: GUIDES</div>
                                </div>
                            </div>

                            <div className="feed-item">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuArtGXm3obbMgvVHZ1Mpfsyb-T9CvrWCznD6LiHh3uqFjBXZn1zHjAkMA-3LJwMqmjgEasjOYzl6X48vAAFGZDAENEyxM13kGuT-FncW9vEGTjKDlz85r1QXEDVVIDVc4IJIiLSeMZq3xDsDztVHwCkgx0h_69690mubu-el-WrLDvrmclIQ98zKdu4kZmebYxPUsqds4G5vB-oYbrFq1dPYDqssP2UuLNLy0NSVimqNvK3ahNZNoe8pk3ohgqZPn4LIVZr-NHh62A" alt="Avatar" className="feed-avatar" />
                                <div className="feed-content">
                                    <div className="feed-action"><span className="feed-bold-primary">Nova_Drift</span> started a new thread <span className="feed-target">"Looking for Squadron: Sector 9"</span></div>
                                    <p className="feed-quote">"Level 50 Pilot looking for a mature group for weekend raids."</p>
                                    <div className="feed-meta">42 MINUTES AGO IN FORUM: RECRUITMENT</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <aside className="aside-container">
                        <div className="stats-panel">
                            <div className="stats-glow"></div>
                            <h4 className="panel-title">FORUM STATISTICS</h4>
                            <div className="stats-row-group">
                                <div className="stat-row">
                                    <span className="stat-row-label">Total Members</span>
                                    <span className="stat-row-val">14,204</span>
                                </div>
                                <div className="stat-row">
                                    <span className="stat-row-label">Online Now</span>
                                    <span className="stat-row-val secondary">1,842</span>
                                </div>
                                <div className="stat-row">
                                    <span className="stat-row-label">Newest Pilot</span>
                                    <span className="stat-row-val primary-sm">Galactic_Joe</span>
                                </div>
                            </div>
                            <div className="server-status-box">
                                <div className="status-header">
                                    <div className="status-dot-green"></div>
                                    <span className="status-label">CENTRAL SERVER STATUS: ONLINE</span>
                                </div>
                                <div className="status-bar-bg">
                                    <div className="status-bar-fill"></div>
                                </div>
                            </div>
                        </div>

                        <div className="sponsor-panel">
                            <h4 className="sponsor-title">ASTRAL SPONSOR</h4>
                            <div className="sponsor-img-container">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvNrUrAl858l8fWHbIE-g1HqgMrmUak88n7NlstPOf0CyEMSEA618TD4WAArZ2QPjy3j4jPMdme3G8qGDqfnwyGujyYPp_0EJBx-nng1bDrCPP-lb3rA61Bfvz4WCouhc9gDwqZF3ZXDDDtK_tOVru8Zfrgd4lK_Oho7akWgV6bYrY4kObUd7UIPpMmp9txYZYjRFwzRZNViEBx7Fq1pgOPnbPgcfg6ogGNNkYMBsP9C6Ic269pLKYej5CYL75sbYVI9ztoXsSIXc" alt="Sponsor" className="sponsor-img" />
                                <div className="sponsor-text-overlay">
                                    <div className="sponsor-brand">Apex Vanguard</div>
                                    <div className="sponsor-sub">THE ELITE ARMORER</div>
                                </div>
                            </div>
                            <p className="sponsor-quote">"Equip yourself with the finest celestial alloys. Visit the astral shop today."</p>
                        </div>
                    </aside>
                </div>
            </main>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-container">
                    <div className="footer-left">
                        <div className="footer-logo">PetraDoxAstralis</div>
                        <div className="footer-copyright">© 2024 PetraDoxAstralis. Celestial Authority Administered.</div>
                    </div>
                    <div className="footer-links">
                        <a href="#" className="footer-link">Discord</a>
                        <a href="#" className="footer-link">Twitter</a>
                        <a href="#" className="footer-link">Wiki</a>
                        <a href="#" className="footer-link">Punishments</a>
                        <a href="#" className="footer-link">Status</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Forum;
