import React from 'react';
import { Link } from 'react-router-dom';

const Punishments = () => {
    return (
        <div className="punishments-container">
            <style>{`
                /* Base styles */
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;900&family=Manrope:wght@300;400;500;600;700&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

                .punishments-container {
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
                    -webkit-font-smoothing: antialiased;
                }

                .punishments-container *::selection {
                    background-color: #4b0082;
                    color: #ddb7ff;
                }

                .material-symbols-outlined {
                    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
                }

                .glass-panel {
                    background: rgba(18, 18, 29, 0.6);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 0.75rem;
                }

                .light-leak-border {
                    border: 1.5px solid transparent;
                    background-image: linear-gradient(#12121d, #12121d), linear-gradient(135deg, #ddb7ff 0%, #3037aa 100%);
                    background-origin: border-box;
                    background-clip: padding-box, border-box;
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
                    gap: 1.5rem;
                    height: 100%;
                }

                @media (min-width: 1024px) {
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
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 8rem 1.5rem 5rem 1.5rem;
                }

                /* Header */
                .page-header {
                    margin-bottom: 5rem;
                }

                .header-flex {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }

                @media (min-width: 768px) {
                    .header-flex {
                        flex-direction: row;
                        align-items: flex-end;
                        justify-content: space-between;
                    }
                }

                .system-label {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 0.1em;
                    color: #ddb7ff;
                    text-transform: uppercase;
                    margin-bottom: 0.5rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }

                .page-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 48px;
                    font-weight: 700;
                    color: white;
                    margin: 0;
                    line-height: 1.1;
                    letter-spacing: -0.02em;
                }

                .page-desc {
                    font-size: 18px;
                    color: #cec3d3;
                    max-width: 42rem;
                    margin-top: 1rem;
                    margin-bottom: 0;
                }

                .status-box {
                    padding: 1.5rem;
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                    border-left: 4px solid #e9c400;
                }

                .status-label {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 10px;
                    color: rgba(206, 195, 211, 0.5);
                    text-transform: uppercase;
                    letter-spacing: 0.2em;
                }

                .status-value-container {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }

                .status-dot-container {
                    position: relative;
                    display: flex;
                    height: 0.75rem;
                    width: 0.75rem;
                }

                .status-dot-ping {
                    position: absolute;
                    display: inline-flex;
                    height: 100%;
                    width: 100%;
                    border-radius: 50%;
                    background-color: #e9c400;
                    opacity: 0.75;
                    animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
                }

                .status-dot-solid {
                    position: relative;
                    display: inline-flex;
                    border-radius: 50%;
                    height: 0.75rem;
                    width: 0.75rem;
                    background-color: #e9c400;
                }

                .status-text {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 24px;
                    font-weight: 500;
                    color: white;
                }

                /* Search Bar */
                .search-section {
                    margin-bottom: 1.5rem;
                }

                .search-panel {
                    padding: 1rem;
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                    align-items: center;
                }

                @media (min-width: 768px) {
                    .search-panel {
                        flex-direction: row;
                    }
                }

                .search-input-wrapper {
                    position: relative;
                    width: 100%;
                }

                .search-icon {
                    position: absolute;
                    left: 1rem;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #cec3d3;
                }

                .search-input {
                    width: 100%;
                    background-color: #0d0d18;
                    border: none;
                    border-radius: 0.5rem;
                    padding: 0.75rem 1rem 0.75rem 3rem;
                    color: #e3e0f1;
                    font-family: 'Manrope', sans-serif;
                    transition: all 0.3s;
                    box-sizing: border-box;
                }

                .search-input:focus {
                    outline: 2px solid #4b0082;
                }

                .search-input::placeholder {
                    color: rgba(206, 195, 211, 0.4);
                }

                .filter-group {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    width: 100%;
                }

                @media (min-width: 768px) {
                    .filter-group {
                        width: auto;
                    }
                }

                .filter-select {
                    background-color: #0d0d18;
                    border: none;
                    border-radius: 0.5rem;
                    padding: 0.75rem 1rem;
                    color: #e3e0f1;
                    min-width: 140px;
                    font-family: 'Manrope', sans-serif;
                    outline: none;
                }

                .filter-select:focus {
                    outline: 2px solid #4b0082;
                }

                .filter-select option {
                    background-color: #0d0d18;
                }

                .btn-filter {
                    background-color: #292935;
                    color: #e3e0f1;
                    padding: 0.75rem 1rem;
                    border-radius: 0.5rem;
                    border: none;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    cursor: pointer;
                    transition: background-color 0.3s;
                }

                .btn-filter:hover {
                    background-color: #383845;
                }

                .btn-filter span.text-label-caps {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                }

                /* Bento Layout */
                .bento-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                }

                @media (min-width: 1024px) {
                    .bento-grid {
                        grid-template-columns: repeat(12, 1fr);
                    }
                }

                /* Main Table */
                .table-container {
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                }

                @media (min-width: 1024px) {
                    .table-container {
                        grid-column: span 9;
                    }
                }

                .table-header-bar {
                    padding: 1rem;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                    background-color: rgba(255, 255, 255, 0.05);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .table-header-left {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }

                .table-header-dot {
                    width: 0.5rem;
                    height: 0.5rem;
                    border-radius: 50%;
                    background-color: #ddb7ff;
                }

                .table-header-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    color: #cec3d3;
                }

                .table-header-id {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 10px;
                    color: rgba(206, 195, 211, 0.3);
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                }

                .table-wrapper {
                    overflow-x: auto;
                }

                .punish-table {
                    width: 100%;
                    text-align: left;
                    border-collapse: collapse;
                }

                .punish-table th {
                    padding: 1.5rem;
                    font-weight: 500;
                    color: #cec3d3;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                }

                .punish-table td {
                    padding: 1.5rem;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                }

                .punish-row {
                    transition: background-color 0.3s;
                }

                .punish-row:hover {
                    background-color: rgba(255, 255, 255, 0.05);
                }

                .player-cell {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }

                .avatar-wrapper {
                    width: 2.5rem;
                    height: 2.5rem;
                    border-radius: 0.25rem;
                    padding: 1px;
                }

                .grad-1 { background-image: linear-gradient(to bottom right, #ddb7ff, #bfc2ff); }
                .grad-2 { background-image: linear-gradient(to bottom right, #e9c400, #bfc2ff); }
                .grad-3 { background-color: #1e293b; }
                .grad-4 { background-image: linear-gradient(to bottom right, #ffb4ab, #4b0082); }

                .avatar-img {
                    width: 100%;
                    height: 100%;
                    border-radius: 0.25rem;
                    object-fit: cover;
                }

                .player-name {
                    color: white;
                    font-weight: 700;
                    letter-spacing: -0.025em;
                }

                .player-uuid {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 10px;
                    color: rgba(206, 195, 211, 0.6);
                }

                .type-badge {
                    padding: 0.25rem 0.75rem;
                    border-radius: 0.125rem;
                    font-size: 10px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: -0.05em;
                }

                .badge-ban { background-color: #93000a; color: #ffb4ab; }
                .badge-mute { background-color: #4b0082; color: #ddb7ff; }
                .badge-kick { background-color: #3037aa; color: #a9afff; }

                .reason-cell {
                    color: #e3e0f1;
                    font-size: 14px;
                    max-width: 200px;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                .punish-row:hover .reason-cell {
                    white-space: normal;
                    overflow: visible;
                }

                .date-cell {
                    font-size: 14px;
                    color: #cec3d3;
                }

                .time-cell {
                    font-size: 10px;
                    color: rgba(206, 195, 211, 0.4);
                }

                .evidence-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.25rem;
                    color: #ddb7ff;
                    text-decoration: none;
                    font-size: 12px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    transition: color 0.3s;
                }

                .evidence-link:hover {
                    color: white;
                }

                .evidence-none {
                    font-size: 10px;
                    color: rgba(206, 195, 211, 0.4);
                    text-transform: uppercase;
                    font-weight: 700;
                }

                /* Pagination */
                .pagination {
                    padding: 1.5rem;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 0.5rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.05);
                }

                .page-btn {
                    width: 2rem;
                    height: 2rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 0.25rem;
                    border: none;
                    background-color: #292935;
                    color: #e3e0f1;
                    cursor: pointer;
                    transition: background-color 0.3s;
                    font-size: 12px;
                }

                .page-btn:hover {
                    background-color: rgba(221, 183, 255, 0.2);
                }

                .page-btn.active {
                    background-color: #ddb7ff;
                    color: #4a0080;
                    font-weight: 700;
                }

                /* Sidebar Widgets */
                .sidebar-widgets {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }

                @media (min-width: 1024px) {
                    .sidebar-widgets {
                        grid-column: span 3;
                    }
                }

                .widget-card {
                    padding: 1.5rem;
                    position: relative;
                    overflow: hidden;
                }

                .widget-icon-bg {
                    position: absolute;
                    top: 0;
                    right: 0;
                    padding: 0.5rem;
                    opacity: 0.1;
                    transition: opacity 0.3s;
                }

                .widget-card:hover .widget-icon-bg {
                    opacity: 0.3;
                }

                .widget-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    color: #cec3d3;
                    margin-bottom: 1rem;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                }

                .stat-item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 1rem;
                }

                .stat-label {
                    font-size: 14px;
                    color: #cec3d3;
                }

                .stat-val-primary { color: #ddb7ff; font-weight: 700; }
                .stat-val-tertiary { color: #e9c400; font-weight: 700; }
                .stat-val-white { color: white; font-weight: 700; }

                .btn-report {
                    width: 100%;
                    margin-top: 1.5rem;
                    padding: 0.75rem;
                    background-color: transparent;
                    color: white;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    cursor: pointer;
                    transition: background-color 0.3s;
                }

                .btn-report:hover {
                    background-color: rgba(255, 255, 255, 0.05);
                }

                .progress-container {
                    margin-bottom: 1.5rem;
                }

                .progress-header {
                    display: flex;
                    justify-content: space-between;
                    font-size: 12px;
                    margin-bottom: 0.5rem;
                }

                .progress-track {
                    height: 0.25rem;
                    background-color: #0d0d18;
                    border-radius: 9999px;
                    overflow: hidden;
                }

                .progress-fill-1 {
                    height: 100%;
                    width: 65%;
                    background-image: linear-gradient(to right, #ffb4ab, #ddb7ff);
                    box-shadow: 0 0 8px rgba(255, 180, 171, 0.5);
                }

                .progress-fill-2 {
                    height: 100%;
                    width: 85%;
                    background-image: linear-gradient(to right, #ddb7ff, #bfc2ff);
                    box-shadow: 0 0 8px rgba(221, 183, 255, 0.5);
                }

                .appeal-card {
                    background-color: rgba(75, 0, 130, 0.2);
                    border: 1px solid rgba(221, 183, 255, 0.2);
                    padding: 1.5rem;
                    border-radius: 0.75rem;
                }

                .appeal-header {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    margin-bottom: 1rem;
                }

                .appeal-title {
                    font-size: 14px;
                    font-weight: 700;
                    color: white;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    margin: 0;
                }

                .appeal-desc {
                    font-size: 12px;
                    color: #cec3d3;
                    line-height: 1.625;
                    margin-bottom: 1rem;
                }

                .appeal-link {
                    color: #ddb7ff;
                    font-size: 12px;
                    font-weight: 700;
                    display: flex;
                    align-items: center;
                    gap: 0.25rem;
                    text-decoration: none;
                }

                .appeal-link .arrow {
                    transition: transform 0.3s;
                }

                .appeal-link:hover .arrow {
                    transform: translateX(4px);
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
                    color: white;
                }
                
                .footer-link.active {
                    color: #818cf8;
                    font-weight: 700;
                }

                .footer-copyright {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 0.875rem;
                    color: #94a3b8;
                }

                @keyframes ping {
                    75%, 100% {
                        transform: scale(2);
                        opacity: 0;
                    }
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
                        <Link to="/support" className="nav-link">Support</Link>
                        <Link to="/rules" className="nav-link">Rules</Link>
                        <Link to="/punishments" className="nav-link active">Punishments</Link>
                    </div>
                    <button className="play-btn">
                        Play Now
                    </button>
                </div>
            </nav>

            <main className="main-content">
                {/* Header Section */}
                <header className="page-header">
                    <div className="header-flex">
                        <div>
                            <div className="system-label">
                                <span className="material-symbols-outlined" style={{fontSize: "14px"}}>gavel</span>
                                CELESTIAL JUSTICE SYSTEM
                            </div>
                            <h1 className="page-title">Public Punishments</h1>
                            <p className="page-desc">
                                PetraDoxAstralis maintains a strictly monitored environment. Our enforcement records are transparent to ensure cosmic balance and accountability across all realms.
                            </p>
                        </div>
                        <div className="glass-panel status-box">
                            <div>
                                <div className="status-label">Live Status</div>
                                <div className="status-value-container">
                                    <span className="status-dot-container">
                                        <span className="status-dot-ping"></span>
                                        <span className="status-dot-solid"></span>
                                    </span>
                                    <span className="status-text">99.8% Order</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Search & Filter Bar */}
                <section className="search-section">
                    <div className="glass-panel search-panel">
                        <div className="search-input-wrapper">
                            <span className="material-symbols-outlined search-icon">search</span>
                            <input className="search-input" placeholder="Search Player History..." type="text" />
                        </div>
                        <div className="filter-group">
                            <select className="filter-select">
                                <option>All Types</option>
                                <option>Ban</option>
                                <option>Mute</option>
                                <option>Kick</option>
                            </select>
                            <button className="btn-filter">
                                <span className="material-symbols-outlined" style={{fontSize: "14px"}}>filter_list</span>
                                <span className="text-label-caps">Filters</span>
                            </button>
                        </div>
                    </div>
                </section>

                {/* Punishments Bento Layout */}
                <div className="bento-grid">
                    {/* Main Data Table */}
                    <div className="glass-panel table-container">
                        <div className="table-header-bar">
                            <div className="table-header-left">
                                <div className="table-header-dot"></div>
                                <span className="table-header-title">Recent Enforcement Records</span>
                            </div>
                            <span className="table-header-id">PTR-DX_SYS_LOG_9921</span>
                        </div>
                        <div className="table-wrapper">
                            <table className="punish-table">
                                <thead>
                                    <tr>
                                        <th>Player</th>
                                        <th style={{textAlign: "center"}}>Type</th>
                                        <th>Reason</th>
                                        <th>Date</th>
                                        <th style={{textAlign: "right"}}>Evidence</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {/* Row 1 */}
                                    <tr className="punish-row">
                                        <td>
                                            <div className="player-cell">
                                                <div className="avatar-wrapper grad-1">
                                                    <img className="avatar-img" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkwWzdDH9ev1NkFQN97OiP3J7q2-_5OOpEygYpMEq1AAgfaRAIPTm92QKpPpyujp75U6e2PowrA5GDayKKOyvnA-RmVSDIgJi936O5ZcNzMutnjZVeHsn7AVR4m2hUNBat91rjz2Inqb5FF7WQebr1n1wtqOn4_4X1LPMtdn5u1qZ90QpzpfAzFda_Bs0mmA5saBNovQcraBe4l1HQ1JXg-NEkzA_qKSJ9D3gNeUN04Yu674xgL5eTgL4XTNIpkcVyqHUbGXO7kAQ" alt="Avatar" />
                                                </div>
                                                <div>
                                                    <div className="player-name">VoidWalker_99</div>
                                                    <div className="player-uuid">UUID: 8821-X9</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{textAlign: "center"}}>
                                            <span className="type-badge badge-ban">Ban</span>
                                        </td>
                                        <td>
                                            <div className="reason-cell">Exploiting: Packet Manipulation in Astra Realm</div>
                                        </td>
                                        <td>
                                            <div className="date-cell">Oct 24, 2024</div>
                                            <div className="time-cell">14:22 GMT</div>
                                        </td>
                                        <td style={{textAlign: "right"}}>
                                            <a className="evidence-link" href="#">
                                                View Log <span className="material-symbols-outlined" style={{fontSize: "14px"}}>open_in_new</span>
                                            </a>
                                        </td>
                                    </tr>
                                    
                                    {/* Row 2 */}
                                    <tr className="punish-row">
                                        <td>
                                            <div className="player-cell">
                                                <div className="avatar-wrapper grad-2">
                                                    <img className="avatar-img" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWSkP4vlCggBmGfhwlIUtDFLktzHES4vrhyrJWgNgQV4cF8d-KYwd6ryoY87sW4GkmrJVmeAZqc43QjUaOa9hM1IrEu3eZhd6H7MphRZqMsJAeHHYOChqb-mtd1SKWdV2RNnb3HYmKdmLrndjjxoqZnNezV97oUViyZnukIauiJiPA1zK9a873z9I1nMg2NMukiQXhLcy6T8rGjmD9JfbnxnEtwVa5Z3DxcCaPlTl9EWtUnKdTIs1PTu10mHPdsMO8jUyySiIoT8w" alt="Avatar" />
                                                </div>
                                                <div>
                                                    <div className="player-name">Stellar_Reaper</div>
                                                    <div className="player-uuid">UUID: 4412-A2</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{textAlign: "center"}}>
                                            <span className="type-badge badge-mute">Mute</span>
                                        </td>
                                        <td>
                                            <div className="reason-cell">Disruptive behavior: Toxicity level 3</div>
                                        </td>
                                        <td>
                                            <div className="date-cell">Oct 24, 2024</div>
                                            <div className="time-cell">12:05 GMT</div>
                                        </td>
                                        <td style={{textAlign: "right"}}>
                                            <a className="evidence-link" href="#">
                                                Record <span className="material-symbols-outlined" style={{fontSize: "14px"}}>open_in_new</span>
                                            </a>
                                        </td>
                                    </tr>

                                    {/* Row 3 */}
                                    <tr className="punish-row">
                                        <td>
                                            <div className="player-cell">
                                                <div className="avatar-wrapper grad-3">
                                                    <img className="avatar-img" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKREwRritvXS6pruWGnAxIZJKJj42pVmgbgHSWdB9qEzJ8T_OlW06IHe4G-Y1G7T45eMiW6lFNy-Eex4LPqzdACTRpajybKh9RTT4Y8PNDpXmUImrCIuzt78WhVmOHX5RFPfJGNy0QroLJ239vv7joEV4F3OOEkH0qzjZ8DbCjqUPkAzOlBNDpnD_pgLvwyF3z7z03K3PLX4H8V0NKq4bbcWuh49vUmWwCmXLUIKP0wYLyAeg2lAfpHAe_60oEinVOH4UM9tvQD9Q" alt="Avatar" />
                                                </div>
                                                <div>
                                                    <div className="player-name">NebulaNova</div>
                                                    <div className="player-uuid">UUID: 3110-B9</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{textAlign: "center"}}>
                                            <span className="type-badge badge-kick">Kick</span>
                                        </td>
                                        <td>
                                            <div className="reason-cell">AFK in Competitive Instance</div>
                                        </td>
                                        <td>
                                            <div className="date-cell">Oct 23, 2024</div>
                                            <div className="time-cell">23:45 GMT</div>
                                        </td>
                                        <td style={{textAlign: "right"}}>
                                            <span className="evidence-none">N/A</span>
                                        </td>
                                    </tr>

                                    {/* Row 4 */}
                                    <tr className="punish-row">
                                        <td>
                                            <div className="player-cell">
                                                <div className="avatar-wrapper grad-4">
                                                    <img className="avatar-img" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQk2eHa_2YbvAhbZ01JrCGyI60kcUmd2mYEae5iKNlp59JzvNTW67ZIIznJCnBILeSI5acQREgwKBl9S_uR7J2azGmyOaSvPokV5UwubwGC6QRuotucfPZNADP1mpI3Xv9u89CKK1_xhPSKRJtp-yc9l5OGJwcxwjtR7ysx1SYDMu6jC0U28HoJo8lPJtlasNwdObB2mJ13Jc6r9CM4FB0QYPCNbyRA1ER_-EsGadiLaZJdHXFxD6rs9xc2UC1JQADTPLSlzyIzI4" alt="Avatar" />
                                                </div>
                                                <div>
                                                    <div className="player-name">Galactic_Gamer</div>
                                                    <div className="player-uuid">UUID: 0021-Z1</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{textAlign: "center"}}>
                                            <span className="type-badge badge-ban">Ban</span>
                                        </td>
                                        <td>
                                            <div className="reason-cell">Alt Account: Evading active ban</div>
                                        </td>
                                        <td>
                                            <div className="date-cell">Oct 23, 2024</div>
                                            <div className="time-cell">20:10 GMT</div>
                                        </td>
                                        <td style={{textAlign: "right"}}>
                                            <a className="evidence-link" href="#">
                                                Archive <span className="material-symbols-outlined" style={{fontSize: "14px"}}>open_in_new</span>
                                            </a>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div className="pagination">
                            <button className="page-btn">
                                <span className="material-symbols-outlined" style={{fontSize: "14px"}}>chevron_left</span>
                            </button>
                            <button className="page-btn active">1</button>
                            <button className="page-btn">2</button>
                            <button className="page-btn">3</button>
                            <button className="page-btn">
                                <span className="material-symbols-outlined" style={{fontSize: "14px"}}>chevron_right</span>
                            </button>
                        </div>
                    </div>

                    {/* Sidebar Widgets */}
                    <div className="sidebar-widgets">
                        {/* Staff Duty Card */}
                        <div className="glass-panel widget-card group">
                            <div className="widget-icon-bg">
                                <span className="material-symbols-outlined" style={{fontSize: "60px"}}>shield</span>
                            </div>
                            <div className="widget-title">Active Authority</div>
                            <div className="stat-item">
                                <span className="stat-label">Online Staff</span>
                                <span className="stat-val-primary">14</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">Tickets Active</span>
                                <span className="stat-val-tertiary">03</span>
                            </div>
                            <button className="btn-report light-leak-border">
                                Report a Player
                            </button>
                        </div>

                        {/* Stats Overview */}
                        <div className="glass-panel widget-card">
                            <div className="widget-title">Enforcement Stats (7d)</div>
                            <div className="progress-container">
                                <div className="progress-header">
                                    <span className="stat-label">Bans</span>
                                    <span className="stat-val-white">124</span>
                                </div>
                                <div className="progress-track">
                                    <div className="progress-fill-1"></div>
                                </div>
                            </div>
                            <div className="progress-container" style={{marginBottom: 0}}>
                                <div className="progress-header">
                                    <span className="stat-label">Mutes</span>
                                    <span className="stat-val-white">431</span>
                                </div>
                                <div className="progress-track">
                                    <div className="progress-fill-2"></div>
                                </div>
                            </div>
                        </div>

                        {/* Legal/Appeals CTA */}
                        <div className="appeal-card">
                            <div className="appeal-header">
                                <span className="material-symbols-outlined text-primary">gavel</span>
                                <h3 className="appeal-title">Appeal Process</h3>
                            </div>
                            <p className="appeal-desc">
                                Do you believe a punishment was issued in error? Access our celestial court for review.
                            </p>
                            <a className="appeal-link group" href="#">
                                SUBMIT APPEAL 
                                <span className="material-symbols-outlined arrow" style={{fontSize: "16px"}}>arrow_forward</span>
                            </a>
                        </div>
                    </div>
                </div>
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
                        <a href="#" className="footer-link active">Punishments</a>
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

export default Punishments;
