export interface PropertyData {
    id: number;
    image: string;
    imageAlt: string;
    price: string;
    address: string;
    neighborhood: string;
    beds: number | string;
    baths: number | string;
    sqft: string;
    badge?: string;
    badgeStyle?: 'dark' | 'light';
}

interface PropertyCardProps {
    property: PropertyData;
}

export default function PropertyCard({ property }: PropertyCardProps) {
    return (
        <div
            className="group flex flex-col overflow-hidden transition-all duration-300"
            style={{
                backgroundColor: '#fff',
                borderRadius: 16,
                border: '1px solid #f3f4f6',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)';
            }}
        >
            {/* Image */}
            <div className="relative overflow-hidden" style={{ height: 256 }}>
                <img
                    src={property.image}
                    alt={property.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                    style={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        backgroundColor: '#000',
                        color: '#fff',
                        fontSize: 12,
                        fontWeight: 700,
                        padding: '6px 12px',
                        borderRadius: 9999,
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                    }}
                >
                    {property.price}
                </div>
                <button
                    style={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        backgroundColor: 'rgba(255,255,255,0.8)',
                        backdropFilter: 'blur(4px)',
                        border: 'none',
                        borderRadius: 9999,
                        padding: 8,
                        cursor: 'pointer',
                        color: '#111827',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#fff')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.8)')}
                >
                    <span className="material-symbols-outlined" style={{ fontSize: 20 }}>favorite</span>
                </button>
                {property.badge && (
                    <div
                        style={{
                            position: 'absolute',
                            bottom: 16,
                            left: 16,
                            backdropFilter: 'blur(8px)',
                            fontSize: 12,
                            fontWeight: property.badgeStyle === 'light' ? 700 : 500,
                            padding: '4px 8px',
                            borderRadius: 4,
                            backgroundColor: property.badgeStyle === 'light' ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.5)',
                            color: property.badgeStyle === 'light' ? '#111827' : '#fff',
                        }}
                    >
                        {property.badge}
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col" style={{ padding: 20 }}>
                <div style={{ marginBottom: 8 }}>
                    <h3
                        className="truncate"
                        style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: 0 }}
                    >
                        {property.address}
                    </h3>
                    <p style={{ fontSize: 14, color: '#6b7280', margin: '2px 0 0 0' }}>{property.neighborhood}</p>
                </div>

                {/* Stats */}
                <div
                    className="flex items-center"
                    style={{
                        gap: 16,
                        padding: '16px 0',
                        borderBottom: '1px solid #f3f4f6',
                        marginBottom: 16,
                    }}
                >
                    <StatItem icon="bed" value={property.beds} label="Beds" />
                    <Divider />
                    <StatItem icon="bathtub" value={property.baths} label={Number(property.baths) === 1 ? 'Bath' : 'Baths'} />
                    <Divider />
                    <StatItem icon="square_foot" value={property.sqft} label="Sqft" />
                </div>

                {/* CTA */}
                <ViewDetailsButton />
            </div>
        </div>
    );
}

function ViewDetailsButton() {
    return (
        <button
            className="mt-auto flex w-full items-center justify-center gap-2 transition-colors"
            style={{
                backgroundColor: '#f9fafb',
                color: '#111827',
                fontWeight: 500,
                padding: '10px 0',
                borderRadius: 12,
                border: '1px solid #e5e7eb',
                cursor: 'pointer',
                fontSize: 14,
                fontFamily: "'Inter', sans-serif",
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#000';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.borderColor = '#000';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f9fafb';
                e.currentTarget.style.color = '#111827';
                e.currentTarget.style.borderColor = '#e5e7eb';
            }}
        >
            View Details
            <span className="material-symbols-outlined" style={{ fontSize: 14 }}>arrow_forward</span>
        </button>
    );
}

function StatItem({ icon, value, label }: { icon: string; value: string | number; label: string }) {
    return (
        <div className="flex items-center" style={{ gap: 6, color: '#374151' }}>
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>{icon}</span>
            <span style={{ fontSize: 14, fontWeight: 600 }}>{value}</span>
            <span style={{ fontSize: 12, color: '#6b7280' }}>{label}</span>
        </div>
    );
}

function Divider() {
    return <div style={{ width: 1, height: 16, backgroundColor: '#e5e7eb' }} />;
}
