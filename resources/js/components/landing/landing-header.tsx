import { Link } from '@inertiajs/react';
import { useState } from 'react';

export default function LandingHeader() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navLinks = [
        { label: 'Home', href: '/landingpage' },
        { label: 'Properties', href: '/properties' },
        { label: 'Maps', href: '/properties/map' },
    ];

    return (
        <>
            <header
                className="sticky top-0 z-50 backdrop-blur-xl"
                style={{
                    background: 'linear-gradient(to right, rgba(255,255,255,0.95), rgba(243,248,255,0.95))',
                    borderBottom: '1px solid rgba(23,84,207,0.08)',
                    boxShadow: '0 1px 12px rgba(23,84,207,0.06)',
                }}
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative flex items-center justify-between" style={{ height: 80 }}>
                        {/* Logo */}
                        <Link href="/landingpage" className="z-10 flex items-center gap-2 no-underline">
                            <span className="material-symbols-outlined" style={{ fontSize: 32, color: '#1754cf' }}>
                                real_estate_agent
                            </span>
                            <h2 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.025em', color: '#111318', margin: 0 }}>
                                Property.
                            </h2>
                        </Link>

                        {/* Desktop Nav — centered */}
                        <nav className="absolute inset-0 hidden items-center justify-center md:flex" style={{ gap: 32 }}>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    className="no-underline transition-colors"
                                    style={{ fontSize: 14, fontWeight: 500, color: '#111318' }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = '#1754cf')}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = '#111318')}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        {/* Mobile Hamburger */}
                        <button
                            className="flex items-center justify-center md:hidden"
                            style={{
                                width: 44,
                                height: 44,
                                borderRadius: 12,
                                border: '1px solid #e5e7eb',
                                backgroundColor: '#fff',
                                cursor: 'pointer',
                            }}
                            onClick={() => setSidebarOpen(true)}
                            aria-label="Open menu"
                        >
                            <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#111318' }}>menu</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-[100]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                >
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0"
                        style={{ backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}
                        onClick={() => setSidebarOpen(false)}
                    />

                    {/* Sidebar Panel */}
                    <div
                        className="absolute top-0 right-0 flex h-full flex-col"
                        style={{
                            width: 280,
                            backgroundColor: '#fff',
                            boxShadow: '-10px 0 30px rgba(0,0,0,0.1)',
                            animation: 'slideIn 0.25s ease-out',
                        }}
                    >
                        {/* Sidebar Header */}
                        <div
                            className="flex items-center justify-between"
                            style={{ padding: '20px 24px', borderBottom: '1px solid #f3f4f6' }}
                        >
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined" style={{ fontSize: 28, color: '#1754cf' }}>
                                    real_estate_agent
                                </span>
                                <span style={{ fontSize: 18, fontWeight: 700, color: '#111318' }}>Property.</span>
                            </div>
                            <button
                                className="flex items-center justify-center"
                                style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 10,
                                    border: 'none',
                                    backgroundColor: '#f3f4f6',
                                    cursor: 'pointer',
                                }}
                                onClick={() => setSidebarOpen(false)}
                                aria-label="Close menu"
                            >
                                <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#111318' }}>close</span>
                            </button>
                        </div>

                        {/* Sidebar Links */}
                        <nav className="flex flex-col" style={{ padding: '16px 12px', gap: 4 }}>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    className="flex items-center no-underline transition-colors"
                                    style={{
                                        padding: '12px 16px',
                                        borderRadius: 10,
                                        fontSize: 15,
                                        fontWeight: 600,
                                        color: '#111318',
                                    }}
                                    onClick={() => setSidebarOpen(false)}
                                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f8fafc')}
                                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>
            )}

            {/* Slide-in animation */}
            <style>{`
                @keyframes slideIn {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
            `}</style>
        </>
    );
}
