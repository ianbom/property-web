export default function HeroSearch() {
    return (
        <div className="relative flex w-full items-center justify-center" style={{ height: 600 }}>
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRA5VxH3nyi4wP7n1GxgFVsjGC_Fv09gRPFpfI7-JhhC1VrkF3xohi--WRmFkWTZ7muMlAwreggn6pI0yLrG0cKpgOVv7tXiwDPvWc5Pmcps1HLFBozb16QgY7Ai5v8QAqgbpCsZRidz-AJ73eEJXaEvnUHSh8A0RzOBgPX9UsSelP05BIvxDQ0CFwEY27tA__xru1T9b-mbNYkJmorI1QVjmii9oAUlY1HEv_ck6_-dL8bMiisczVUw_5asLl50k_MXyuNTbr9T0"
                    alt="Modern luxury house exterior with pool at twilight"
                    className="h-full w-full object-cover"
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.4), rgba(0,0,0,0.7))',
                    }}
                />
            </div>

            {/* Content */}
            <div className="container relative z-10 mx-auto flex flex-col items-center px-4 text-center">
                <h1
                    className="mb-4 drop-shadow-sm"
                    style={{
                        color: '#fff',
                        fontSize: 'clamp(2rem, 5vw, 3.75rem)',
                        fontWeight: 900,
                        lineHeight: 1.1,
                        letterSpacing: '-0.025em',
                        maxWidth: 900,
                    }}
                >
                    Find Your Dream Home <br className="hidden md:block" /> With Confidence
                </h1>
                <p
                    className="mb-10 drop-shadow-sm"
                    style={{ color: '#e5e7eb', fontSize: 'clamp(1rem, 2vw, 1.25rem)', fontWeight: 500, maxWidth: 640, margin: '0 auto 40px' }}
                >
                    Browse the highest quality listings in top neighborhoods. Your new journey starts here.
                </p>

                {/* Search Bar */}
                <div
                    className="flex w-full flex-col gap-2 md:flex-row"
                    style={{
                        maxWidth: 900,
                        backgroundColor: '#fff',
                        padding: 8,
                        borderRadius: 12,
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
                    }}
                >
                    <div className="grid flex-1 grid-cols-1 gap-2 md:grid-cols-3">
                        {/* Location */}
                        <SearchField icon="location_on" placeholder="City, Zip, Neighborhood" type="input" />
                        {/* Property Type */}
                        <SearchField
                            icon="home"
                            placeholder="Property Type"
                            type="select"
                            options={['House', 'Apartment', 'Condo', 'Villa']}
                        />
                        {/* Price Range */}
                        <SearchField
                            icon="attach_money"
                            placeholder="Price Range"
                            type="select"
                            options={['$100k - $300k', '$300k - $600k', '$600k - $1M', '$1M+']}
                        />
                    </div>
                    <button
                        className="flex w-full items-center justify-center gap-2 transition-colors md:w-auto"
                        style={{
                            height: 56,
                            padding: '0 32px',
                            borderRadius: 8,
                            backgroundColor: '#000',
                            color: '#fff',
                            fontWeight: 700,
                            fontSize: 18,
                            border: 'none',
                            cursor: 'pointer',
                            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                            fontFamily: "'Inter', sans-serif",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1f2937')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#000')}
                    >
                        <span className="material-symbols-outlined">search</span>
                        <span>Search</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

function SearchField({
    icon,
    placeholder,
    type,
    options,
}: {
    icon: string;
    placeholder: string;
    type: 'input' | 'select';
    options?: string[];
}) {
    const baseStyle: React.CSSProperties = {
        width: '100%',
        height: 56,
        paddingLeft: 40,
        paddingRight: type === 'select' ? 40 : 16,
        borderRadius: 8,
        backgroundColor: '#f9fafb',
        border: 'none',
        fontSize: 14,
        fontWeight: 500,
        color: '#111318',
        outline: 'none',
        fontFamily: "'Inter', sans-serif",
        appearance: type === 'select' ? 'none' : undefined,
        cursor: type === 'select' ? 'pointer' : undefined,
    };

    return (
        <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center" style={{ paddingLeft: 12 }}>
                <span className="material-symbols-outlined" style={{ color: '#9ca3af' }}>{icon}</span>
            </div>
            {type === 'input' ? (
                <input type="text" placeholder={placeholder} style={baseStyle} />
            ) : (
                <>
                    <select defaultValue="" style={baseStyle}>
                        <option disabled value="">{placeholder}</option>
                        {options?.map((opt) => (
                            <option key={opt}>{opt}</option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center" style={{ paddingRight: 12 }}>
                        <span className="material-symbols-outlined" style={{ color: '#9ca3af' }}>expand_more</span>
                    </div>
                </>
            )}
        </div>
    );
}
