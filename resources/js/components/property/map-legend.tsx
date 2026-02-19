export default function MapLegend() {
    const items = [
        { color: '#000000', label: 'Available' },
        { color: '#94a3b8', label: 'Pending' },
        { color: '#f87171', label: 'Sold' },
    ];

    return (
        <div
            style={{
                position: 'absolute',
                bottom: 32,
                left: 32,
                zIndex: 1000,
                backgroundColor: 'rgba(255,255,255,0.8)',
                backdropFilter: 'blur(12px)',
                padding: 16,
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.2)',
                boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)',
                display: 'flex',
                gap: 24,
                fontFamily: "'Inter', sans-serif",
            }}
        >
            {items.map((item) => (
                <div key={item.label} className="flex items-center" style={{ gap: 8 }}>
                    <div style={{ width: 12, height: 12, backgroundColor: item.color, borderRadius: 9999 }} />
                    <span style={{ fontSize: 12, fontWeight: 700 }}>{item.label}</span>
                </div>
            ))}
        </div>
    );
}
