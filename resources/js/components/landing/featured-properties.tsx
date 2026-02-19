interface FeaturedProperty {
    id: number;
    image: string;
    imageAlt: string;
    label: string;
    price: string;
    title: string;
    location: string;
    beds: number;
    baths: number | string;
    sqft: string;
    favorited?: boolean;
}

const PROPERTIES: FeaturedProperty[] = [
    {
        id: 1,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPIJ_fV34ayQO6_xMrue7EqPAhU2QZc3hU7trIE8MZeWhVGmBIjV6PmpzZenZl7rQrfxwYCvdCsD8AtY1BInRCPgySbxUl2FMNBSifLdPHDDYcqZLpsCvglgeRgSfI9K5ZgzqNIpz_YRKjHgP8nfnf9bOzjTNOj1gEoXy9sa4E-dbrCWhuqFJGsY2eNQuGD9_kvvDv_94MqtcRw8BlRDVR9tYTdDMu_aYduRW8pGYyql0vE8a84uBGrEv9OK-0_u_JEMJyRlMloDU',
        imageAlt: 'Modern suburban home with large windows',
        label: 'For Sale',
        price: '$850,000',
        title: 'Modern Family Villa',
        location: 'Beverly Hills, CA',
        beds: 4,
        baths: 3,
        sqft: '2,500',
        favorited: true,
    },
    {
        id: 2,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBhM2s5QQZK_whQzcAZqZZB4kMnAdjsjIsjVQo14l667AxH8LRWx7VYykIxGp7K2KOh8CoDMoFBzDp6BxBiTcnzwzV9zX9ASp7J1TutkhF3pI-0yGn7O13A5i36PNAU9ZnuvMjC3s-urJ6Gnz_cj58YO8FfPK3EKdD1OfkQrY7AR_yiwx8x8Hu8u-bs2rqS-P_TTNHRO7TeQCvjTIjwsTAOrNJWf93T6vhWDFmu9_PXJNK3UniHYGyJCTFKtjEez4SvaLWeLMFULA',
        imageAlt: 'Luxury white modern villa with pool',
        label: 'For Rent',
        price: '$4,200/mo',
        title: 'Oceanview Apartment',
        location: 'Miami Beach, FL',
        beds: 2,
        baths: 2,
        sqft: '1,200',
    },
    {
        id: 3,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFyYwsqZ_oN8KXgpZYOsbODwiEqTslKqhv8CyOu2mGyQdjhzVjQR4vNECtw-OhsQiyQNOMwSdNsTNVHk4oeOP1-_FyCxKHyg3KGDemns2IuV7l1hAzfa3p8j2y5DzoKu_hUKs5F-UdCTKImxia-r6rbInfwjXHzkEB-fxswYL7oTKXkg8jnTAiruzaYVa4r723DbXhox6Asj1kAzUVxKAP771Li0UFy9s01KNubIsUPhZSusdWKhDJvuahIQFKVx3cHaVhHoH7pkg',
        imageAlt: 'Contemporary glass house in nature',
        label: 'For Sale',
        price: '$1,250,000',
        title: 'Forest Retreat',
        location: 'Portland, OR',
        beds: 3,
        baths: 2.5,
        sqft: '3,100',
    },
];

export default function FeaturedProperties() {
    return (
        <section style={{ padding: '80px 0', backgroundColor: '#fff' }}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div>
                        <h2 style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.025em', color: '#111318', margin: '0 0 8px 0' }}>
                            Featured Properties
                        </h2>
                        <p style={{ fontSize: 18, color: '#636f88', margin: 0 }}>Hand-picked properties by our team.</p>
                    </div>
                    <a
                        href="#"
                        className="group inline-flex items-center gap-1 no-underline"
                        style={{ color: '#1754cf', fontWeight: 700 }}
                    >
                        View All Properties
                        <span className="material-symbols-outlined transition-transform group-hover:translate-x-1" style={{ fontSize: 18 }}>
                            arrow_forward
                        </span>
                    </a>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {PROPERTIES.map((p) => (
                        <PropertyCard key={p.id} property={p} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function PropertyCard({ property }: { property: FeaturedProperty }) {
    return (
        <div
            className="group flex flex-col overflow-hidden transition-all duration-300"
            style={{
                backgroundColor: '#fff',
                borderRadius: 16,
                border: '1px solid #f3f4f6',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0,0,0,0.1)')}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)')}
        >
            {/* Image */}
            <div className="relative overflow-hidden" style={{ height: 256 }}>
                <img
                    src={property.image}
                    alt={property.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Label Badge */}
                <div
                    style={{
                        position: 'absolute', top: 16, left: 16,
                        backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(4px)',
                        padding: '4px 12px', borderRadius: 9999,
                        fontSize: 12, fontWeight: 700, color: '#111318',
                        textTransform: 'uppercase', letterSpacing: '0.05em',
                    }}
                >
                    {property.label}
                </div>
                {/* Price */}
                <div style={{ position: 'absolute', bottom: 16, left: 16 }}>
                    <span
                        style={{
                            backgroundColor: '#000', color: '#fff',
                            padding: '8px 16px', borderRadius: 8,
                            fontWeight: 700, fontSize: 18,
                            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                        }}
                    >
                        {property.price}
                    </span>
                </div>
                {/* Favorite */}
                <button
                    style={{
                        position: 'absolute', top: 16, right: 16,
                        padding: 8, borderRadius: 9999,
                        backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)',
                        border: 'none', cursor: 'pointer', color: '#fff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                >
                    <span
                        className="material-symbols-outlined"
                        style={property.favorited ? { fontVariationSettings: "'FILL' 1", color: '#fff' } : {}}
                    >
                        favorite
                    </span>
                </button>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col" style={{ padding: 24 }}>
                <div style={{ marginBottom: 16 }}>
                    <h3 style={{ fontSize: 20, fontWeight: 700, color: '#111318', margin: '0 0 4px 0' }}>{property.title}</h3>
                    <p className="flex items-center" style={{ gap: 4, fontSize: 14, color: '#636f88', margin: 0 }}>
                        <span className="material-symbols-outlined" style={{ fontSize: 18 }}>location_on</span>
                        {property.location}
                    </p>
                </div>

                {/* Stats */}
                <div
                    className="flex items-center"
                    style={{ gap: 16, padding: '16px 0', borderTop: '1px solid #f3f4f6', fontSize: 14, color: '#636f88' }}
                >
                    <StatItem icon="bed" value={property.beds} label="Beds" />
                    <StatItem icon="bathtub" value={property.baths} label="Baths" />
                    <StatItem icon="square_foot" value={property.sqft} label="sqft" />
                </div>

                {/* CTA */}
                <div style={{ marginTop: 'auto', paddingTop: 16 }}>
                    <button
                        className="w-full transition-all"
                        style={{
                            padding: '12px 0', borderRadius: 8,
                            border: '1px solid #1754cf', backgroundColor: '#fff',
                            color: '#1754cf', fontWeight: 700,
                            fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.05em',
                            cursor: 'pointer', fontFamily: "'Inter', sans-serif",
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#1754cf'; e.currentTarget.style.color = '#fff'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#fff'; e.currentTarget.style.color = '#1754cf'; }}
                    >
                        More Details
                    </button>
                </div>
            </div>
        </div>
    );
}

function StatItem({ icon, value, label }: { icon: string; value: string | number; label: string }) {
    return (
        <div className="flex items-center" style={{ gap: 4 }}>
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>{icon}</span>
            <span style={{ fontWeight: 700, color: '#111318' }}>{value}</span>
            {label}
        </div>
    );
}
