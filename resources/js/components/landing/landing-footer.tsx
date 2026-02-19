const COMPANY_LINKS = ['About Us', 'Careers', 'Blog', 'Press'];
const RESOURCE_LINKS = ['Buyers Guide', 'Sellers Guide', 'Market Reports', 'Mortgage Calculator'];

export default function LandingFooter() {
    const linkStyle: React.CSSProperties = {
        color: '#9ca3af',
        textDecoration: 'none',
        transition: 'color 0.15s ease',
        fontSize: 14,
    };

    return (
        <footer style={{ backgroundColor: '#111621', borderTop: '1px solid #1f2937', paddingTop: 64, paddingBottom: 32 }}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Top Grid */}
                <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div>
                        <div className="mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined" style={{ fontSize: 30, color: '#1754cf' }}>real_estate_agent</span>
                            <span style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>Property.</span>
                        </div>
                        <p style={{ color: '#9ca3af', marginBottom: 24, fontSize: 14, lineHeight: 1.6 }}>
                            We are redefining the real estate experience with technology and transparency. Find your place with us.
                        </p>
                        <div className="flex" style={{ gap: 16 }}>
                            {['fb', 'in', 'tw'].map((s) => (
                                <a
                                    key={s}
                                    href="#"
                                    className="flex items-center justify-center transition-colors"
                                    style={{
                                        width: 40, height: 40, borderRadius: 9999,
                                        backgroundColor: '#1f2937', color: '#9ca3af',
                                        textDecoration: 'none', fontSize: 14, fontWeight: 700,
                                    }}
                                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#1754cf'; e.currentTarget.style.color = '#fff'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#1f2937'; e.currentTarget.style.color = '#9ca3af'; }}
                                >
                                    {s}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 18, marginBottom: 24 }}>Company</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
                            {COMPANY_LINKS.map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        style={linkStyle}
                                        onMouseEnter={(e) => (e.currentTarget.style.color = '#1754cf')}
                                        onMouseLeave={(e) => (e.currentTarget.style.color = '#9ca3af')}
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 18, marginBottom: 24 }}>Resources</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
                            {RESOURCE_LINKS.map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        style={linkStyle}
                                        onMouseEnter={(e) => (e.currentTarget.style.color = '#1754cf')}
                                        onMouseLeave={(e) => (e.currentTarget.style.color = '#9ca3af')}
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 18, marginBottom: 24 }}>Contact</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <li className="flex items-start" style={{ gap: 12, color: '#9ca3af', fontSize: 14 }}>
                                <span className="material-symbols-outlined" style={{ color: '#1754cf', marginTop: 2 }}>location_on</span>
                                <span>123 Real Estate Blvd,<br />New York, NY 10001</span>
                            </li>
                            <li className="flex items-center" style={{ gap: 12, color: '#9ca3af', fontSize: 14 }}>
                                <span className="material-symbols-outlined" style={{ color: '#1754cf' }}>phone</span>
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center" style={{ gap: 12, color: '#9ca3af', fontSize: 14 }}>
                                <span className="material-symbols-outlined" style={{ color: '#1754cf' }}>email</span>
                                <span>hello@property.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div
                    className="flex flex-col items-center justify-between gap-4 md:flex-row"
                    style={{ paddingTop: 32, borderTop: '1px solid #1f2937', fontSize: 14, color: '#6b7280' }}
                >
                    <p style={{ margin: 0 }}>© 2024 Property Inc. All rights reserved.</p>
                    <div className="flex" style={{ gap: 24 }}>
                        <a
                            href="#"
                            style={{ color: '#6b7280', textDecoration: 'none', transition: 'color 0.15s ease' }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = '#6b7280')}
                        >
                            Privacy Policy
                        </a>
                        <a
                            href="#"
                            style={{ color: '#6b7280', textDecoration: 'none', transition: 'color 0.15s ease' }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = '#6b7280')}
                        >
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
