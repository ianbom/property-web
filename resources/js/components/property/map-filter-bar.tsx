import { useState } from 'react';

interface MapFilterBarProps {
    onSearch?: (query: string) => void;
    activeView?: 'map' | 'list';
    onViewChange?: (view: 'map' | 'list') => void;
    filterCount?: number;
}

export default function MapFilterBar({
    onSearch,
    activeView = 'map',
    onViewChange,
    filterCount = 3,
}: MapFilterBarProps) {
    const [query, setQuery] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value);
        onSearch?.(e.target.value);
    };

    return (
        <div
            className="flex shrink-0 flex-wrap items-center justify-between"
            style={{
                backgroundColor: '#fff',
                borderBottom: '1px solid #e5e7eb',
                padding: '12px 24px',
                gap: 16,
                zIndex: 40,
            }}
        >
            {/* Search */}
            <div className="flex min-w-[300px] flex-1" style={{ maxWidth: 512 }}>
                <div className="relative w-full">
                    <span
                        className="material-symbols-outlined absolute"
                        style={{ left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}
                    >
                        search
                    </span>
                    <input
                        type="text"
                        value={query}
                        onChange={handleChange}
                        placeholder="City, Neighborhood, or ZIP"
                        style={{
                            width: '100%',
                            paddingLeft: 40,
                            paddingRight: 16,
                            paddingTop: 8,
                            paddingBottom: 8,
                            backgroundColor: '#f1f5f9',
                            border: 'none',
                            borderRadius: 12,
                            fontSize: 14,
                            outline: 'none',
                            fontFamily: "'Inter', sans-serif",
                            color: '#0f172a',
                        }}
                        onFocus={(e) => (e.currentTarget.style.boxShadow = '0 0 0 2px rgba(0,0,0,0.1)')}
                        onBlur={(e) => (e.currentTarget.style.boxShadow = 'none')}
                    />
                </div>
            </div>

            {/* View Toggle + Filters */}
            <div className="flex items-center" style={{ gap: 12 }}>
                {/* View Toggle */}
                <div className="flex" style={{ backgroundColor: '#f1f5f9', padding: 4, borderRadius: 12 }}>
                    <ViewToggleButton
                        icon="map"
                        label="Map View"
                        active={activeView === 'map'}
                        onClick={() => onViewChange?.('map')}
                    />
                    <ViewToggleButton
                        icon="list"
                        label="List View"
                        active={activeView === 'list'}
                        onClick={() => onViewChange?.('list')}
                    />
                </div>

                {/* Filters Button */}
                <button
                    className="flex items-center transition-all"
                    style={{
                        gap: 8,
                        padding: '8px 16px',
                        border: '1px solid #e2e8f0',
                        borderRadius: 12,
                        backgroundColor: '#fff',
                        cursor: 'pointer',
                        fontSize: 14,
                        fontWeight: 600,
                        fontFamily: "'Inter', sans-serif",
                        color: '#0f172a',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f8fafc')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#fff')}
                >
                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>tune</span>
                    Filters
                    {filterCount > 0 && (
                        <span
                            className="flex items-center justify-center"
                            style={{
                                backgroundColor: '#000',
                                color: '#fff',
                                fontSize: 10,
                                width: 20,
                                height: 20,
                                borderRadius: 9999,
                                marginLeft: 4,
                                fontWeight: 700,
                            }}
                        >
                            {filterCount}
                        </span>
                    )}
                </button>
            </div>
        </div>
    );
}

function ViewToggleButton({
    icon,
    label,
    active,
    onClick,
}: {
    icon: string;
    label: string;
    active: boolean;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className="flex items-center transition-colors"
            style={{
                gap: 8,
                padding: '6px 16px',
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                fontFamily: "'Inter', sans-serif",
                backgroundColor: active ? '#fff' : 'transparent',
                color: active ? '#0f172a' : '#64748b',
                boxShadow: active ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
            }}
        >
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>{icon}</span>
            {label}
        </button>
    );
}
