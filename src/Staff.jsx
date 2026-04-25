import React from 'react';
import { Link } from 'react-router-dom';

const Staff = () => {
    return (
        <div className="staff-container">
            <style>{`
                /* Base styles */
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;800;900&family=Manrope:wght@200;300;400;500;600;700;800&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

                .staff-container {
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

                .staff-container *::selection {
                    background-color: #4b0082;
                    color: #ddb7ff;
                }

                .material-symbols-outlined {
                    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
                }

                .glass-panel {
                    background: rgba(255, 255, 255, 0.03);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }

                .glow-purple { 
                    box-shadow: 0 0 20px rgba(186, 126, 244, 0.15); 
                    border-color: rgba(186, 126, 244, 0.3); 
                }
                
                .glow-gold { 
                    box-shadow: 0 0 20px rgba(233, 196, 0, 0.15); 
                    border-color: rgba(233, 196, 0, 0.3); 
                }
                
                .glow-blue { 
                    box-shadow: 0 0 20px rgba(191, 194, 255, 0.15); 
                    border-color: rgba(191, 194, 255, 0.3); 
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
                    transition: all 0.2s ease-in-out;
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
                    background-color: #4b0082;
                    color: white;
                    padding: 0.5rem 1.5rem;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    line-height: 1;
                    letter-spacing: 0.1em;
                    font-weight: 700;
                    text-transform: uppercase;
                    border: 1px solid rgba(221, 183, 255, 0.2);
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .play-btn:hover {
                    background-color: #ba7ef4;
                }
                
                .play-btn:active {
                    transform: scale(0.95);
                }

                /* Main Content */
                .main-content {
                    padding-top: 8rem;
                    padding-bottom: 5rem;
                    max-width: 1280px;
                    margin: 0 auto;
                    padding-left: 2rem;
                    padding-right: 2rem;
                }

                /* Header Section */
                .header-section {
                    text-align: center;
                    margin-bottom: 5rem;
                }

                .system-node-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.25rem 0.75rem;
                    border-color: rgba(186, 126, 244, 0.2);
                    margin-bottom: 1rem;
                }

                .system-node-text {
                    font-size: 10px;
                    font-family: 'Space Grotesk', sans-serif;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    color: #ddb7ff;
                }

                .page-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 48px;
                    font-weight: 700;
                    color: white;
                    margin-bottom: 1rem;
                    letter-spacing: -0.02em;
                    line-height: 1.1;
                }

                .page-subtitle {
                    font-size: 18px;
                    color: #cec3d3;
                    max-width: 42rem;
                    margin: 0 auto;
                }

                /* Staff Grid */
                .staff-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 24px;
                }

                @media (min-width: 768px) {
                    .staff-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                @media (min-width: 1024px) {
                    .staff-grid {
                        grid-template-columns: repeat(4, 1fr);
                    }
                }

                .section-header-col {
                    margin-bottom: 1rem;
                }

                @media (min-width: 1024px) {
                    .section-header-col {
                        grid-column: span 4;
                    }
                }

                .section-header-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 32px;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    letter-spacing: -0.01em;
                }

                .section-header-title.primary { color: #ddb7ff; }
                .section-header-title.tertiary { color: #e9c400; }
                .section-header-title.secondary { color: #bfc2ff; }
                .section-header-title.variant { color: #cec3d3; }

                .line-indicator {
                    width: 3rem;
                    height: 1px;
                }
                
                .line-indicator.primary { background-color: #ddb7ff; }
                .line-indicator.tertiary { background-color: #e9c400; }
                .line-indicator.secondary { background-color: #bfc2ff; }
                .line-indicator.variant { background-color: #cec3d3; }

                /* Staff Card */
                .staff-card {
                    padding: 24px;
                    position: relative;
                    transition: all 0.3s;
                }

                .staff-card.hover-bg:hover {
                    background-color: rgba(255, 255, 255, 0.05);
                }

                .uid-badge {
                    position: absolute;
                    top: 0.5rem;
                    left: 0.75rem;
                    font-size: 10px;
                    font-family: 'Space Grotesk', sans-serif;
                    color: rgba(255, 255, 255, 0.2);
                    letter-spacing: -0.05em;
                    z-index: 10;
                }

                .staff-img-container {
                    position: relative;
                    width: 100%;
                    aspect-ratio: 4 / 5;
                    margin-bottom: 1.5rem;
                    overflow: hidden;
                    background-color: #343440;
                }

                .staff-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                
                .staff-img.opacity-hover {
                    opacity: 0.8;
                    transition: opacity 0.3s;
                }
                
                .staff-card:hover .staff-img.opacity-hover {
                    opacity: 1;
                }

                .status-overlay {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 100%;
                    padding: 0.5rem;
                    background-image: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
                }

                .status-indicator {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }

                .status-dot {
                    width: 0.5rem;
                    height: 0.5rem;
                    border-radius: 50%;
                }
                
                .status-dot.online {
                    background-color: #10b981;
                    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
                }
                
                .status-dot.offline {
                    background-color: #64748b;
                }

                .status-text {
                    font-size: 10px;
                    text-transform: uppercase;
                    font-weight: 700;
                    letter-spacing: -0.05em;
                }
                
                .status-text.online { color: #34d399; }
                .status-text.offline { color: #94a3b8; }

                .staff-info {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                .staff-name-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-end;
                }

                .staff-name {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 24px;
                    font-weight: 500;
                    color: white;
                    margin: 0;
                    line-height: 1.3;
                }

                .role-badge {
                    padding: 0.125rem 0.5rem;
                    font-size: 10px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                }

                .role-owner {
                    background-color: #4b0082;
                    color: white;
                }
                
                .role-admin {
                    background-color: #c9a900;
                    color: #4c3f00;
                }
                
                .role-dev {
                    background-color: #3037aa;
                    color: white;
                }
                
                .role-mod {
                    background-color: #343440;
                    color: #cec3d3;
                }

                .staff-desc {
                    font-size: 16px;
                    color: #cec3d3;
                    margin: 0;
                }
                
                .line-clamp {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                .mt-section {
                    margin-top: 3rem;
                }

                /* CTA Section */
                .cta-section {
                    margin-top: 5rem;
                    padding: 3rem;
                    text-align: center;
                    border-color: rgba(221, 183, 255, 0.1);
                }

                .cta-title {
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 32px;
                    font-weight: 600;
                    color: white;
                    margin-bottom: 1rem;
                }

                .cta-desc {
                    font-size: 16px;
                    color: #cec3d3;
                    margin-bottom: 1.5rem;
                    max-width: 36rem;
                    margin-left: auto;
                    margin-right: auto;
                }

                .btn-apply {
                    padding: 1rem 2rem;
                    background-color: transparent;
                    border: 1px solid #ddb7ff;
                    color: #ddb7ff;
                    font-family: 'Space Grotesk', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    cursor: pointer;
                    transition: all 0.3s;
                }

                .btn-apply:hover {
                    background-color: rgba(221, 183, 255, 0.1);
                }
                
                .btn-apply:active {
                    transform: scale(0.95);
                }

                /* Footer */
                .footer {
                    width: 100%;
                    padding: 3rem 0;
                    margin-top: 5rem;
                    background-color: #020617;
                    border-top: 1px solid rgba(99, 102, 241, 0.2);
                    font-family: 'Space Grotesk', sans-serif;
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
                }

                .footer-links {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 2rem;
                    font-size: 0.875rem;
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

                .footer-copyright {
                    color: #64748b;
                    font-size: 0.75rem;
                }

                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: .5; }
                }
            `}</style>

            {/* TopNavBar */}
            <nav className="navbar">
                <div className="nav-container">
                    <div className="nav-left">
                        <div className="logo">PetraDoxAstralis</div>
                        <div className="nav-links">
                            <Link to="/" className="nav-link">Home</Link>
                            <Link to="/forum" className="nav-link">Forum</Link>
                            <Link to="/staff" className="nav-link active">Staff</Link>
                            <Link to="/store" className="nav-link">Store</Link>
                            <Link to="/support" className="nav-link">Support</Link>
                            <Link to="/rules" className="nav-link">Rules</Link>
                            <Link to="/punishments" className="nav-link">Punishments</Link>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="play-btn">Play Now</button>
                    </div>
                </div>
            </nav>

            {/* Main Content Canvas */}
            <main className="main-content">
                {/* Header Section */}
                <section className="header-section">
                    <div className="glass-panel system-node-badge">
                        <span className="system-node-text">System Node 01-A</span>
                    </div>
                    <h1 className="page-title">Celestial Authority</h1>
                    <p className="page-subtitle">
                        The administrators of PetraDoxAstralis oversee the balance of the cosmic realms. Professional, dedicated, and vigilant.
                    </p>
                </section>

                {/* Staff Grid */}
                <div className="staff-grid">
                    {/* Rank: Owner */}
                    <div className="section-header-col">
                        <h2 className="section-header-title primary">
                            <span className="line-indicator primary"></span>
                            Governance
                        </h2>
                    </div>

                    {/* Staff Card: Owner */}
                    <div className="glass-panel glow-purple staff-card hover-bg">
                        <span className="uid-badge">UID: 0001-ALPHA</span>
                        <div className="staff-img-container">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHSwdp-lBM63XEgpUIJKzIL9sFJhdIxgyIjFTclynqBIuk8R4XvdFZSr01-tx0lF7If3hwtNsNlrgE3V_z0-vhwaVd302B273Wagwx9aHZiwQL3xWjUSHw0avEoeNpfnV4WK_QIioIN4KUa2ayTfcSs2YfKmREOi_Y9ZaZzmzhQX4H3oUniTqBNII0nc6TJ2JgOWgchLoWSGmQHe1khKSn8lJnTUH6KJAnxtRz2higYfVkFQhB1uxGmM80rD_ZHnDlil6HZpezxYk" alt="Aetheris" className="staff-img" />
                            <div className="status-overlay">
                                <div className="status-indicator">
                                    <span className="status-dot online"></span>
                                    <span className="status-text online">Online</span>
                                </div>
                            </div>
                        </div>
                        <div className="staff-info">
                            <div className="staff-name-row">
                                <h3 className="staff-name">Aetheris</h3>
                                <span className="role-badge role-owner">Owner</span>
                            </div>
                            <p className="staff-desc line-clamp">Architect of the PetraDox System. Supreme oversight and platform development.</p>
                        </div>
                    </div>

                    {/* Admins Section */}
                    <div className="section-header-col mt-section">
                        <h2 className="section-header-title tertiary">
                            <span className="line-indicator tertiary"></span>
                            Administrators
                        </h2>
                    </div>

                    {/* Staff Card: Admin 1 */}
                    <div className="glass-panel glow-gold staff-card">
                        <span className="uid-badge">UID: 0422-STEL</span>
                        <div className="staff-img-container">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXiiJYK-E9wAv5Ie4K94yLnMJbWTqGTbGnDTFlQ1K6OyelpFZjH1PLKX8sUpl16XD4ZKlxv_flDgHuipH43D0CqmFyCJIkWN7i3Eon6MKnu3RYG46bJIplQVMV10T-QUPtmqAqY878vPeq62wNblc6wDJMKokyCC8F_DUre7HrELDaXlv497XPvNmIs1vPc44AZk_pbowkQJ9RrGDTJ2wt03XCCzAacxPkOSa5RG5-Z_ejRRLBLlgEk2zhXaaOmZAJwZKlsFvOuYY" alt="Vesper" className="staff-img" />
                            <div className="status-overlay">
                                <div className="status-indicator">
                                    <span className="status-dot online"></span>
                                    <span className="status-text online">Online</span>
                                </div>
                            </div>
                        </div>
                        <div className="staff-info">
                            <div className="staff-name-row">
                                <h3 className="staff-name">Vesper</h3>
                                <span className="role-badge role-admin">Admin</span>
                            </div>
                            <p className="staff-desc">Global operations and community integrity.</p>
                        </div>
                    </div>

                    {/* Staff Card: Admin 2 */}
                    <div className="glass-panel glow-gold staff-card">
                        <span className="uid-badge">UID: 0891-NOVA</span>
                        <div className="staff-img-container">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuChb0wSb1L9IWCtBDuAQASr7hOzFmPhpXmXAqDqk5RO4wfZXKnsKT7miCnZB90uj2E0zXoWEXNBpKpJstRsveOMAinSn7h1CbzBQ0BVo1HCGI40CGtMQ6JAqh52qwl6JGfaAC3Ws6OKMEyf-_c6IzpzdZkTDwAbfKnbxR2ungTETN8KQnr0z_LKguhOYvKNhBtYbr5gcLPKzZCuIkW6S3yn6c94Lq73gLVjjx13gZFD09LYJwJJDgxwDJNbxQhKACCKnA8Nc7-3GKs" alt="NovaPrime" className="staff-img" />
                            <div className="status-overlay">
                                <div className="status-indicator">
                                    <span className="status-dot offline"></span>
                                    <span className="status-text offline">Offline</span>
                                </div>
                            </div>
                        </div>
                        <div className="staff-info">
                            <div className="staff-name-row">
                                <h3 className="staff-name">NovaPrime</h3>
                                <span className="role-badge role-admin">Admin</span>
                            </div>
                            <p className="staff-desc">Economy management and player relations.</p>
                        </div>
                    </div>

                    {/* Developers Section */}
                    <div className="section-header-col mt-section">
                        <h2 className="section-header-title secondary">
                            <span className="line-indicator secondary"></span>
                            Developers
                        </h2>
                    </div>

                    {/* Staff Card: Dev 1 */}
                    <div className="glass-panel glow-blue staff-card">
                        <span className="uid-badge">UID: CODE-91</span>
                        <div className="staff-img-container">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRYzzMkgP_un0bBZ9W0exFwlblSMKi1tEJkqR75y5bxIPwbhV8wawh8H6HBXWZSwlf7_LUpF5rdklN8i08hzdiRem_GqaeHRNg-Qc78NdbAdzukkFu7FAjBKTFBCHXI4DTH07UeZWNc1a4e5NsZZVuVlVwbV1Xia1M0U4BTK8PytreoPat7kbSWCWPv7MKER6DoKfjZ1BmOAvGNgUmOi8VV9xHSmZnJI-VIdsDQN2nRTlopRKed1FlaH6Hf2Oy4lmsHKgm7M0ZCaI" alt="Z3ro" className="staff-img" />
                            <div className="status-overlay">
                                <div className="status-indicator">
                                    <span className="status-dot online"></span>
                                    <span className="status-text online" style={{color: '#34d399'}}>In-Dev</span>
                                </div>
                            </div>
                        </div>
                        <div className="staff-info">
                            <div className="staff-name-row">
                                <h3 className="staff-name">Z3ro</h3>
                                <span className="role-badge role-dev">Developer</span>
                            </div>
                            <p className="staff-desc">Lead Systems Architect & Plugin Engineering.</p>
                        </div>
                    </div>

                    {/* Moderators Section */}
                    <div className="section-header-col mt-section">
                        <h2 className="section-header-title variant">
                            <span className="line-indicator variant"></span>
                            Moderators
                        </h2>
                    </div>

                    {/* Staff Card: Mod 1 */}
                    <div className="glass-panel staff-card" style={{borderColor: 'rgba(255,255,255,0.05)'}}>
                        <span className="uid-badge">UID: 1201-MOD</span>
                        <div className="staff-img-container">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJ6bhG9bvQqkvyaNcqZANuvBhusBtCMfb8MNXJRBp8FWT79I_jG4DhTptBo3A5fwwHAGTOJ3Kz_2CkCaHHZgau91sr9qGBXcRGv8FLoG5IBvOf3Ko9u5rAPuX_1vqJeYCo8OP_fu_GYSDUWOCyA5ODuk4myb-KCg7oiJ_F57RLAKdlSTZggdtWOiYqrUrdOsubc_UPgPUZF4NzXG4NnEbguvm1ZqDNCaeo8DS9AzwVNnQeGV28-QUWLIs0gI9ze3kblFwSdl1Vl9s" alt="Lyra" className="staff-img opacity-hover" />
                            <div className="status-overlay">
                                <div className="status-indicator">
                                    <span className="status-dot online"></span>
                                    <span className="status-text online">Online</span>
                                </div>
                            </div>
                        </div>
                        <div className="staff-info">
                            <div className="staff-name-row">
                                <h3 className="staff-name">Lyra</h3>
                                <span className="role-badge role-mod">Moderator</span>
                            </div>
                        </div>
                    </div>

                    {/* Staff Card: Mod 2 */}
                    <div className="glass-panel staff-card" style={{borderColor: 'rgba(255,255,255,0.05)'}}>
                        <span className="uid-badge">UID: 1442-MOD</span>
                        <div className="staff-img-container">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuChnVgIAnHafw4V_t9yAxq5_ZCT-pA_-dMQ-6-Vj9r-Tm_aa_mT6vBy-16KO5LE9Z443fBtGdim1HAxJcoBCI7lrsJEns2aLQ0vs9L0ALyKchw5dxJ5dwnvitsTkQ7e4pNx23EOh3aP4A_76Rhis-u_IXv5wUZ_ega6ghz1Eo64WheU3AggEpJ_VtIdXsMBMaaWjob6vKutovB6-HeZ4CgjokPf3x1XM14WXkHO3KrVzWPkGzcRvO2mPh0fceejFN9eROEmNhB7H_A" alt="Kaelen" className="staff-img opacity-hover" />
                            <div className="status-overlay">
                                <div className="status-indicator">
                                    <span className="status-dot online"></span>
                                    <span className="status-text online">Online</span>
                                </div>
                            </div>
                        </div>
                        <div className="staff-info">
                            <div className="staff-name-row">
                                <h3 className="staff-name">Kaelen</h3>
                                <span className="role-badge role-mod">Moderator</span>
                            </div>
                        </div>
                    </div>

                    {/* Staff Card: Mod 3 */}
                    <div className="glass-panel staff-card" style={{borderColor: 'rgba(255,255,255,0.05)'}}>
                        <span className="uid-badge">UID: 1905-MOD</span>
                        <div className="staff-img-container">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyb60uDnukCpYU5ZQIi6JZA7WJ_BrbpaonkOvpzlvJU-AXpB-XfxBf3FiZ0oNN6_Cj3FbVx4mvYf-deZuthdnavhvUq89catOtScZyDEIeRYhuZWAGDaDhX9IlrseEheqgIkJ8GmKsEsJJn5qwzglL65aEgtN0fqSV4hunD9vXVEsEgjdiiH-fxTLkaJA3COvpBblC3F-GjqTXpvquI2bO87qGn7t7I0Ok9TSXd4iYrzJrVmuHwNIhBJOVVBhVSlp5wbB-bLtJQkY" alt="Elysia" className="staff-img opacity-hover" />
                            <div className="status-overlay">
                                <div className="status-indicator">
                                    <span className="status-dot offline"></span>
                                    <span className="status-text offline">Offline</span>
                                </div>
                            </div>
                        </div>
                        <div className="staff-info">
                            <div className="staff-name-row">
                                <h3 className="staff-name">Elysia</h3>
                                <span className="role-badge role-mod">Moderator</span>
                            </div>
                        </div>
                    </div>

                    {/* Staff Card: Mod 4 */}
                    <div className="glass-panel staff-card" style={{borderColor: 'rgba(255,255,255,0.05)'}}>
                        <span className="uid-badge">UID: 2110-MOD</span>
                        <div className="staff-img-container">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1NcLvdsUhkAdp97WZevg4ftCPqGIjjvGBz-ti02vxs1RKepB3mTmMxWqnkL_YCP6r0hzEXupvA3pnp32l_OKHmOr0khE1HY-EhAFw3PlvkP7nrtQQ9qTnbp8BnNCbMZahMK566rCaOjp4Jck4y4J4Sqm_oP_ZTNFPLQLaFj-8c8Jgmag2LCf-dwr6i7J9dHmozHbh3CHcOpk38FnoqHmHwwyATuKvTctz62yBLNlUO3DMVHzEscYVN8hrwgKqNphUA73dohFnlOo" alt="Brimstone" className="staff-img opacity-hover" />
                            <div className="status-overlay">
                                <div className="status-indicator">
                                    <span className="status-dot offline"></span>
                                    <span className="status-text offline">Offline</span>
                                </div>
                            </div>
                        </div>
                        <div className="staff-info">
                            <div className="staff-name-row">
                                <h3 className="staff-name">Brimstone</h3>
                                <span className="role-badge role-mod">Moderator</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Join Staff Call to Action */}
                <section className="glass-panel cta-section">
                    <h2 className="cta-title">Want to Join the Authority?</h2>
                    <p className="cta-desc">
                        We are always looking for dedicated individuals to help maintain the celestial order. Applications are currently open for Helper positions.
                    </p>
                    <button className="btn-apply">
                        Submit Application
                    </button>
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

export default Staff;
