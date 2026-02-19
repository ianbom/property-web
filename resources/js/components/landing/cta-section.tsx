export default function CtaSection() {
    return (
        <section className="relative overflow-hidden" style={{ padding: '96px 0', backgroundColor: '#000' }}>
            {/* Gradient overlay */}
            <div
                className="absolute top-0 right-0 h-full"
                style={{
                    width: '50%',
                    background: 'linear-gradient(to left, #111827, #000)',
                    opacity: 0.5,
                }}
            />

            <div className="container relative z-10 mx-auto px-4 text-center">
                <h2
                    style={{
                        color: '#fff',
                        fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                        fontWeight: 900,
                        letterSpacing: '-0.025em',
                        margin: '0 0 24px 0',
                    }}
                >
                    Ready to Find Your Perfect Home?
                </h2>
                <p
                    className="mx-auto"
                    style={{ color: '#9ca3af', fontSize: 'clamp(1rem, 2vw, 1.25rem)', maxWidth: 640, margin: '0 auto 40px' }}
                >
                    Join thousands of happy homeowners who found their property with us. Start your search today.
                </p>
                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                    <button
                        className="transition-colors"
                        style={{
                            height: 56,
                            padding: '0 40px',
                            borderRadius: 8,
                            backgroundColor: '#1754cf',
                            color: '#fff',
                            fontWeight: 700,
                            fontSize: 18,
                            border: 'none',
                            cursor: 'pointer',
                            boxShadow: '0 10px 15px -3px rgba(59,130,246,0.2)',
                            fontFamily: "'Inter', sans-serif",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#2563eb')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#1754cf')}
                    >
                        Get Started
                    </button>
                    <button
                        className="transition-colors"
                        style={{
                            height: 56,
                            padding: '0 40px',
                            borderRadius: 8,
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            color: '#fff',
                            fontWeight: 700,
                            fontSize: 18,
                            border: '1px solid rgba(255,255,255,0.2)',
                            cursor: 'pointer',
                            fontFamily: "'Inter', sans-serif",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}
                    >
                        Contact an Agent
                    </button>
                </div>
            </div>
        </section>
    );
}
