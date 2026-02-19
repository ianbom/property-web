import { useState } from 'react';

import Pagination from '@/components/property/pagination';
import PropertyCard from '@/components/property/property-card';
import type { PropertyData } from '@/components/property/property-card';
import PropertyFilters from '@/components/property/property-filters';
import SearchBar from '@/components/property/search-bar';
import UserLayout from '@/layouts/user-layout';

const PROPERTIES: PropertyData[] = [
    {
        id: 1,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTMvi1RcRp_yLRRh2hm_BllkGlvQZ-4NV2PeCpcOW_MRRA7skcPeLlZNoSEh1WH_I3jT6gjNDm6iqOpstLiXGloOdG_XIDWy4Q7v9g_Hx_KFDMptRtlHJnlHhX7GgptaKHn5w_8Dog7fK5FrX6s090K2uQcHWPTHbRUNQZA8f-90A8sVDeTT19IZJL3WNvQktiKOQDe3dYC7Sosp87nKMMe5IIrgKMrb1NxMvLtYEmjGL7VpbWe_Y5evzz8kZ3VrUnsxT4xbl-fVs',
        imageAlt: 'Modern two-story suburban home with a large driveway',
        price: '$850,000',
        address: '123 Pineview Avenue',
        neighborhood: 'Queen Anne, Seattle, WA',
        beds: 3,
        baths: 2,
        sqft: '1,850',
        badge: 'New Listing',
        badgeStyle: 'dark',
    },
    {
        id: 2,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2EfpcEpi35aMjJacNfuGpp3QnrGvxdhxeT477KzCBYX9xLjTTwBWqRL3tlcsiyMSXyJYrLJIaGRweZE2-gqTlwApxGRIPtKoogXNkJlx7leEPNkv48xsQmgquUteMER3hx8Tb1iN6DNHq1z_fLzZ2NVC_V2TgeVbC9ekkmUXAiowwdfzxwp4nYpSlNnLZVjiZ7q3YSrtGyqid8_pY3uclo01nK4NQ2I4U4L45-vc1kzw5wf33jSZcGJKrSLCpJVK6FpMnr7qnstE',
        imageAlt: 'Contemporary luxury villa with pool and large glass windows',
        price: '$1,200,000',
        address: '450 Highland Drive',
        neighborhood: 'Capitol Hill, Seattle, WA',
        beds: 4,
        baths: 3.5,
        sqft: '2,400',
    },
    {
        id: 3,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2QAhxLeHHZe2HesWRzlxkpPTKqA-QO-tLZa7J8xPODT8qOPdySTolwZrz1J05p_7yROFdrItfu4mZLhd7eZyQ3iyR1_jZgUfRkN4JIpAhbzuuKKZYHh6cxbcnut-WDYeE6beAjxJrvduwo4KL-19I45QW5n6nhCeCxeuTx-ykfQph0wP1I1E0IYZEZQV5rKDnpPZOsnrKadXt4NduCxre9bYn8osFBcmEkDpXiuQSuI7PqmFnYyl7Jim8SqAhQJA7_obsMjtVYbY',
        imageAlt: 'Classic american house with well-kept lawn and porch',
        price: '$625,000',
        address: '78 Maple Street',
        neighborhood: 'Ballard, Seattle, WA',
        beds: 2,
        baths: 1,
        sqft: '1,100',
        badge: 'Open House Sun 2pm',
        badgeStyle: 'light',
    },
    {
        id: 4,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCix0yPIiEAkkGf41omY1_EJzhUjj8I6Zf6QYc099e8nlJcX2ooG4r_44vN6-VX0KRy0_LnJNX_tej8_BsH-vBnI_qIDeDCLW56YN5WdMnqOZBvsnTtrHcnrceIpRPdfw9nx5XKBBS4RJFPxO3Krtd3q43yA1UHk28KMa3c7UNnip4zzOcRGOeSg-1UzlG50K3-tJ2EV2YnRZ_J_-zPisfBebmDIqDgB4CzKyFH2TppIorzhAa-L2-AHdRDWxiUZk4HUsw2i5ppm4E',
        imageAlt: 'Minimalist modern townhouse interior living room view',
        price: '$945,000',
        address: '8802 Westlake Ave',
        neighborhood: 'South Lake Union, Seattle, WA',
        beds: 3,
        baths: 2.5,
        sqft: '1,950',
    },
];

const SORT_OPTIONS = ['Newest Listings', 'Price (High to Low)', 'Price (Low to High)', 'Square Feet'];

export default function PropertyIndex() {
    const [currentPage, setCurrentPage] = useState(1);
    const [sortBy, setSortBy] = useState(SORT_OPTIONS[0]);

    return (
        <UserLayout title="Real Estate Search Results">
            {/* Breadcrumbs & Search */}
            <div
                className="flex flex-col justify-between gap-6 md:flex-row md:items-center"
                style={{ marginBottom: 40, borderBottom: '1px solid #f3f4f6', paddingBottom: 32 }}
            >
                <div className="flex w-full flex-col md:w-auto" style={{ gap: 16 }}>
                    <nav className="flex items-center" style={{ gap: 8, fontSize: 14, color: '#6b7280' }}>
                        <a href="#" className="no-underline transition-colors hover:!text-black" style={{ color: '#6b7280' }}>
                            Home
                        </a>
                        <span className="material-symbols-outlined" style={{ fontSize: 12 }}>chevron_right</span>
                        <a href="#" className="no-underline transition-colors hover:!text-black" style={{ color: '#6b7280' }}>
                            Search
                        </a>
                        <span className="material-symbols-outlined" style={{ fontSize: 12 }}>chevron_right</span>
                        <span style={{ color: '#111827', fontWeight: 500 }}>Seattle, WA</span>
                    </nav>
                    <h1 style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.025em', color: '#111827', margin: 0 }}>
                        Find your next home
                    </h1>
                </div>
                <div className="w-full" style={{ maxWidth: 448 }}>
                    <SearchBar />
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col lg:flex-row" style={{ gap: 40 }}>
                {/* Sidebar Filters */}
                <PropertyFilters />

                {/* Property Listings */}
                <section className="flex w-full flex-col lg:w-3/4">
                    {/* Results Header */}
                    <div className="flex flex-col justify-between sm:flex-row sm:items-center" style={{ marginBottom: 24, gap: 16 }}>
                        <div>
                            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111827', margin: 0 }}>
                                Seattle, WA Real Estate
                            </h2>
                            <p style={{ fontSize: 14, color: '#6b7280', marginTop: 4 }}>142 Listings found</p>
                        </div>
                        <div className="flex items-center" style={{ gap: 12 }}>
                            <span className="hidden sm:inline" style={{ fontSize: 14, color: '#6b7280' }}>Sort by:</span>
                            <div className="relative">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    style={{
                                        appearance: 'none',
                                        backgroundColor: '#fff',
                                        border: '1px solid #e5e7eb',
                                        color: '#111827',
                                        fontSize: 14,
                                        fontWeight: 500,
                                        borderRadius: 8,
                                        paddingLeft: 12,
                                        paddingRight: 40,
                                        paddingTop: 8,
                                        paddingBottom: 8,
                                        outline: 'none',
                                        cursor: 'pointer',
                                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                        fontFamily: "'Inter', sans-serif",
                                    }}
                                    onFocus={(e) => { e.currentTarget.style.borderColor = '#000'; e.currentTarget.style.boxShadow = '0 0 0 1px #000'; }}
                                    onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)'; }}
                                >
                                    {SORT_OPTIONS.map((opt) => (
                                        <option key={opt}>{opt}</option>
                                    ))}
                                </select>
                                <div
                                    className="pointer-events-none absolute inset-y-0 right-0 flex items-center"
                                    style={{ paddingRight: 8, color: '#6b7280' }}
                                >
                                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>expand_more</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Property Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 32 }}>
                        {PROPERTIES.map((property) => (
                            <PropertyCard key={property.id} property={property} />
                        ))}
                    </div>

                    {/* Pagination */}
                    <Pagination
                        currentPage={currentPage}
                        totalPages={12}
                        onPageChange={setCurrentPage}
                    />
                </section>
            </div>
        </UserLayout>
    );
}
