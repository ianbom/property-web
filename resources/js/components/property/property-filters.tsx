import { useState } from 'react';

interface PropertyFiltersProps {
    onApply?: (filters: FilterState) => void;
}

interface FilterState {
    propertyTypes: string[];
    priceMin: string;
    priceMax: string;
    bedrooms: string;
    bathrooms: string;
    amenities: string[];
}

const PROPERTY_TYPES = ['House', 'Condo / Co-op', 'Townhouse', 'Multi-Family'];
const BEDROOM_OPTIONS = ['Any', '1+', '2+', '3+'];
const BATHROOM_OPTIONS = ['Any', '1+', '2+', '3+'];
const AMENITY_OPTIONS = ['Parking', 'Pool', 'Air Conditioning'];

export default function PropertyFilters({ onApply }: PropertyFiltersProps) {
    const [propertyTypes, setPropertyTypes] = useState<string[]>(['House']);
    const [priceMin, setPriceMin] = useState('');
    const [priceMax, setPriceMax] = useState('');
    const [bedrooms, setBedrooms] = useState('2+');
    const [bathrooms, setBathrooms] = useState('Any');
    const [amenities, setAmenities] = useState<string[]>([]);

    const togglePropertyType = (type: string) => {
        setPropertyTypes((prev) =>
            prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
        );
    };

    const toggleAmenity = (amenity: string) => {
        setAmenities((prev) =>
            prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity],
        );
    };

    const handleApply = () => {
        onApply?.({ propertyTypes, priceMin, priceMax, bedrooms, bathrooms, amenities });
    };

    const inputStyle: React.CSSProperties = {
        width: '100%',
        paddingLeft: 24,
        paddingRight: 8,
        paddingTop: 8,
        paddingBottom: 8,
        fontSize: 14,
        border: '1px solid #e5e7eb',
        borderRadius: 8,
        outline: 'none',
        fontFamily: "'Inter', sans-serif",
    };

    return (
        <aside className="flex w-full flex-col lg:w-1/4" style={{ gap: 32 }}>
            <div className="flex items-center justify-between lg:hidden">
                <h2 style={{ fontSize: 18, fontWeight: 700 }}>Filters</h2>
                <button style={{ fontSize: 14, fontWeight: 500, color: '#000', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer' }}>
                    Reset all
                </button>
            </div>

            {/* Property Type */}
            <FilterSection title="Property Type">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {PROPERTY_TYPES.map((type) => (
                        <CheckboxItem
                            key={type}
                            label={type}
                            checked={propertyTypes.includes(type)}
                            onChange={() => togglePropertyType(type)}
                        />
                    ))}
                </div>
            </FilterSection>

            <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: 0 }} />

            {/* Price Range */}
            <FilterSection title="Price Range">
                <div className="flex items-center" style={{ gap: 8 }}>
                    <div className="relative w-full">
                        <span style={{ position: 'absolute', left: 12, top: 9, fontSize: 14, color: '#6b7280' }}>$</span>
                        <input
                            type="number"
                            value={priceMin}
                            onChange={(e) => setPriceMin(e.target.value)}
                            placeholder="Min"
                            style={inputStyle}
                            onFocus={(e) => { e.currentTarget.style.borderColor = '#000'; e.currentTarget.style.boxShadow = '0 0 0 1px #000'; }}
                            onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = 'none'; }}
                        />
                    </div>
                    <span style={{ color: '#9ca3af' }}>-</span>
                    <div className="relative w-full">
                        <span style={{ position: 'absolute', left: 12, top: 9, fontSize: 14, color: '#6b7280' }}>$</span>
                        <input
                            type="number"
                            value={priceMax}
                            onChange={(e) => setPriceMax(e.target.value)}
                            placeholder="Max"
                            style={inputStyle}
                            onFocus={(e) => { e.currentTarget.style.borderColor = '#000'; e.currentTarget.style.boxShadow = '0 0 0 1px #000'; }}
                            onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = 'none'; }}
                        />
                    </div>
                </div>
            </FilterSection>

            <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: 0 }} />

            {/* Bedrooms */}
            <FilterSection title="Bedrooms">
                <ButtonGroup options={BEDROOM_OPTIONS} selected={bedrooms} onSelect={setBedrooms} />
            </FilterSection>

            {/* Bathrooms */}
            <FilterSection title="Bathrooms">
                <ButtonGroup options={BATHROOM_OPTIONS} selected={bathrooms} onSelect={setBathrooms} />
            </FilterSection>

            {/* Amenities */}
            <FilterSection title="Amenities">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {AMENITY_OPTIONS.map((amenity) => (
                        <CheckboxItem
                            key={amenity}
                            label={amenity}
                            checked={amenities.includes(amenity)}
                            onChange={() => toggleAmenity(amenity)}
                        />
                    ))}
                </div>
            </FilterSection>

            <div style={{ marginTop: 16 }}>
                <button
                    onClick={handleApply}
                    style={{
                        width: '100%',
                        backgroundColor: '#000',
                        color: '#fff',
                        fontWeight: 600,
                        padding: '12px 0',
                        borderRadius: 12,
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: 14,
                        fontFamily: "'Inter', sans-serif",
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#1f2937';
                        e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#000';
                        e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
                    }}
                >
                    Apply Filters
                </button>
            </div>
        </aside>
    );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#111827', margin: 0 }}>
                {title}
            </h3>
            {children}
        </div>
    );
}

function CheckboxItem({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
    return (
        <label className="flex cursor-pointer items-center" style={{ gap: 12 }}>
            <input
                type="checkbox"
                checked={checked}
                onChange={onChange}
                style={{
                    width: 20,
                    height: 20,
                    borderRadius: 4,
                    accentColor: '#000',
                    cursor: 'pointer',
                }}
            />
            <span style={{ fontSize: 14, color: '#374151' }}>{label}</span>
        </label>
    );
}

function ButtonGroup({ options, selected, onSelect }: { options: string[]; selected: string; onSelect: (val: string) => void }) {
    return (
        <div className="flex" style={{ gap: 8 }}>
            {options.map((opt) => (
                <button
                    key={opt}
                    onClick={() => onSelect(opt)}
                    style={{
                        flex: 1,
                        padding: '8px 0',
                        fontSize: 14,
                        fontWeight: 500,
                        borderRadius: 8,
                        cursor: 'pointer',
                        fontFamily: "'Inter', sans-serif",
                        transition: 'all 0.15s ease',
                        backgroundColor: selected === opt ? '#000' : '#fff',
                        color: selected === opt ? '#fff' : '#374151',
                        border: selected === opt ? '1px solid #000' : '1px solid #e5e7eb',
                        boxShadow: selected === opt ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
                    }}
                >
                    {opt}
                </button>
            ))}
        </div>
    );
}
