const FEATURES = [
    {
        icon: 'manage_search',
        title: 'Advanced Search',
        description: 'Filter properties by specific amenities, neighborhoods, schools, and more to find your exact match.',
    },
    {
        icon: 'map',
        title: 'Interactive Map',
        description: 'Visualize property locations, check nearby facilities, and explore neighborhoods with our dynamic map.',
    },
    {
        icon: 'support_agent',
        title: 'Trusted Agents',
        description: 'Connect with top-rated local agents who are ready to guide you through every step of the process.',
    },
];

export default function WhyChooseUs() {
    return (
        <section style={{ padding: '80px 0', backgroundColor: '#f6f6f8', borderTop: '1px solid #f3f4f6', borderBottom: '1px solid #f3f4f6' }}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mx-auto mb-16 text-center" style={{ maxWidth: 768 }}>
                    <h2
                        style={{
                            fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                            fontWeight: 900,
                            letterSpacing: '-0.025em',
                            color: '#111318',
                            margin: '0 0 16px 0',
                        }}
                    >
                        Why Choose Us
                    </h2>
                    <p style={{ fontSize: 18, color: '#636f88', margin: 0 }}>
                        We provide a seamless property buying experience with our cutting-edge technology and dedicated team.
                    </p>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {FEATURES.map((feature) => (
                        <div
                            key={feature.title}
                            className="flex flex-col items-center text-center transition-shadow"
                            style={{
                                backgroundColor: '#fff',
                                padding: 32,
                                borderRadius: 16,
                                border: '1px solid #f3f4f6',
                                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)')}
                            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)')}
                        >
                            <div
                                className="flex items-center justify-center"
                                style={{
                                    width: 64,
                                    height: 64,
                                    borderRadius: 16,
                                    backgroundColor: 'rgba(23,84,207,0.1)',
                                    marginBottom: 24,
                                }}
                            >
                                <span className="material-symbols-outlined" style={{ fontSize: 30, color: '#1754cf' }}>
                                    {feature.icon}
                                </span>
                            </div>
                            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#111318', margin: '0 0 12px 0' }}>
                                {feature.title}
                            </h3>
                            <p style={{ fontSize: 14, color: '#636f88', margin: 0, lineHeight: 1.6 }}>
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
