export interface MapPropertyData {
    id: number;
    lat: number;
    lng: number;
    price: string;
    priceShort: string;
    address: string;
    image: string;
    imageAlt: string;
    beds: number;
    baths: number;
    sqft: string;
    status: 'active' | 'pending' | 'sold';
}

interface PropertyPopupProps {
    property: MapPropertyData;
    onClose: () => void;
}

export default function PropertyPopup({ property, onClose }: PropertyPopupProps) {
    return (
        <div
            style={{
                width: 320,
                backgroundColor: '#fff',
                borderRadius: 16,
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
                overflow: 'hidden',
                border: '1px solid #f1f5f9',
                fontFamily: "'Inter', sans-serif",
            }}
        >
            {/* Image */}
            <div className="group relative overflow-hidden" style={{ height: 192 }}>
                <img
                    src={property.image}
                    alt={property.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                    onClick={onClose}
                    className="absolute flex items-center justify-center transition-colors"
                    style={{
                        top: 12,
                        left: 12,
                        width: 36,
                        height: 36,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        color: '#fff',
                        borderRadius: 9999,
                        border: 'none',
                        cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#000')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.5)')}
                >
                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>close</span>
                </button>
                <button
                    className="absolute flex items-center justify-center transition-transform hover:scale-110"
                    style={{
                        top: 12,
                        right: 12,
                        width: 36,
                        height: 36,
                        backgroundColor: 'rgba(255,255,255,0.9)',
                        borderRadius: 9999,
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                    }}
                >
                    <span className="material-symbols-outlined" style={{ color: '#ef4444', fontVariationSettings: "'FILL' 1" }}>
                        favorite
                    </span>
                </button>
            </div>

            {/* Content */}
            <div style={{ padding: 20 }}>
                <div className="flex items-center" style={{ gap: 8, marginBottom: 4 }}>
                    <div style={{ width: 8, height: 8, backgroundColor: '#22c55e', borderRadius: 9999 }} />
                    <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#64748b' }}>
                        Active Listing
                    </span>
                </div>
                <h3 style={{ fontSize: 24, fontWeight: 700, color: '#0f172a', margin: '4px 0' }}>{property.price}</h3>
                <p style={{ fontSize: 14, color: '#475569', margin: '0 0 16px 0' }}>{property.address}</p>

                {/* Stats */}
                <div
                    className="flex items-center justify-between"
                    style={{ borderTop: '1px solid #f1f5f9', paddingTop: 16, marginBottom: 20 }}
                >
                    <StatItem icon="bed" label={`${property.beds} Beds`} />
                    <StatItem icon="bathtub" label={`${property.baths} Baths`} />
                    <StatItem icon="straighten" label={`${property.sqft} sqft`} />
                </div>

                {/* CTA */}
                <button
                    className="w-full transition-opacity hover:opacity-90"
                    style={{
                        backgroundColor: '#000',
                        color: '#fff',
                        fontWeight: 700,
                        padding: '12px 0',
                        borderRadius: 12,
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: 14,
                        fontFamily: "'Inter', sans-serif",
                    }}
                >
                    View Details
                </button>
            </div>
        </div>
    );
}

function StatItem({ icon, label }: { icon: string; label: string }) {
    return (
        <div className="flex flex-col items-center">
            <span className="material-symbols-outlined" style={{ color: '#94a3b8', fontSize: 18 }}>{icon}</span>
            <span style={{ fontSize: 12, fontWeight: 700, marginTop: 4 }}>{label}</span>
        </div>
    );
}
