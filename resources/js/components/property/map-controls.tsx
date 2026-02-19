interface MapControlsProps {
    onZoomIn: () => void;
    onZoomOut: () => void;
    onLocate: () => void;
}

export default function MapControls({ onZoomIn, onZoomOut, onLocate }: MapControlsProps) {
    const btnStyle: React.CSSProperties = {
        width: 48,
        height: 48,
        backgroundColor: '#fff',
        borderRadius: 12,
        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#0f172a',
        border: 'none',
        cursor: 'pointer',
        transition: 'background-color 0.15s ease',
    };

    return (
        <div
            className="flex flex-col"
            style={{ position: 'absolute', bottom: 32, right: 32, zIndex: 1000, gap: 8 }}
        >
            <button
                style={btnStyle}
                onClick={onZoomIn}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f8fafc')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#fff')}
                aria-label="Zoom in"
            >
                <span className="material-symbols-outlined">add</span>
            </button>
            <button
                style={btnStyle}
                onClick={onZoomOut}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f8fafc')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#fff')}
                aria-label="Zoom out"
            >
                <span className="material-symbols-outlined">remove</span>
            </button>
            <button
                style={{ ...btnStyle, marginTop: 8 }}
                onClick={onLocate}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f8fafc')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#fff')}
                aria-label="My location"
            >
                <span className="material-symbols-outlined">near_me</span>
            </button>
        </div>
    );
}
