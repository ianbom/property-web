import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef, useState } from 'react';

import MapControls from '@/components/property/map-controls';
import MapFilterBar from '@/components/property/map-filter-bar';
import MapLegend from '@/components/property/map-legend';
import PropertyPopup from '@/components/property/property-popup';
import type { MapPropertyData } from '@/components/property/property-popup';
import UserLayout from '@/layouts/user-layout';

const PROPERTIES: MapPropertyData[] = [
    {
        id: 1,
        lat: 34.0736,
        lng: -118.3965,
        price: '$920,000',
        priceShort: '$920k',
        address: '456 Canyon Dr, Beverly Hills, CA 90210',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTMvi1RcRp_yLRRh2hm_BllkGlvQZ-4NV2PeCpcOW_MRRA7skcPeLlZNoSEh1WH_I3jT6gjNDm6iqOpstLiXGloOdG_XIDWy4Q7v9g_Hx_KFDMptRtlHJnlHhX7GgptaKHn5w_8Dog7fK5FrX6s090K2uQcHWPTHbRUNQZA8f-90A8sVDeTT19IZJL3WNvQktiKOQDe3dYC7Sosp87nKMMe5IIrgKMrb1NxMvLtYEmjGL7VpbWe_Y5evzz8kZ3VrUnsxT4xbl-fVs',
        imageAlt: 'Modern home with driveway',
        beds: 3,
        baths: 2,
        sqft: '1,800',
        status: 'active',
    },
    {
        id: 2,
        lat: 34.0515,
        lng: -118.4107,
        price: '$1,100,000',
        priceShort: '$1.1M',
        address: '789 Wilshire Blvd, Beverly Hills, CA 90210',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2EfpcEpi35aMjJacNfuGpp3QnrGvxdhxeT477KzCBYX9xLjTTwBWqRL3tlcsiyMSXyJYrLJIaGRweZE2-gqTlwApxGRIPtKoogXNkJlx7leEPNkv48xsQmgquUteMER3hx8Tb1iN6DNHq1z_fLzZ2NVC_V2TgeVbC9ekkmUXAiowwdfzxwp4nYpSlNnLZVjiZ7q3YSrtGyqid8_pY3uclo01nK4NQ2I4U4L45-vc1kzw5wf33jSZcGJKrSLCpJVK6FpMnr7qnstE',
        imageAlt: 'Contemporary luxury villa',
        beds: 5,
        baths: 4,
        sqft: '3,200',
        status: 'active',
    },
    {
        id: 3,
        lat: 34.0395,
        lng: -118.3558,
        price: '$750,000',
        priceShort: '$750k',
        address: '321 La Brea Ave, Los Angeles, CA 90036',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2QAhxLeHHZe2HesWRzlxkpPTKqA-QO-tLZa7J8xPODT8qOPdySTolwZrz1J05p_7yROFdrItfu4mZLhd7eZyQ3iyR1_jZgUfRkN4JIpAhbzuuKKZYHh6cxbcnut-WDYeE6beAjxJrvduwo4KL-19I45QW5n6nhCeCxeuTx-ykfQph0wP1I1E0IYZEZQV5rKDnpPZOsnrKadXt4NduCxre9bYn8osFBcmEkDpXiuQSuI7PqmFnYyl7Jim8SqAhQJA7_obsMjtVYbY',
        imageAlt: 'Classic house with lawn',
        beds: 2,
        baths: 1,
        sqft: '1,100',
        status: 'active',
    },
    {
        id: 4,
        lat: 34.0585,
        lng: -118.3755,
        price: '$1,250,000',
        priceShort: '$1.25M',
        address: '123 Maple St, Beverly Hills, CA 90210',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBTEb5fL267WfKCyvUCL_O0kcd3gNCPC_RuA6o-EeUHQTYzl_sc5Twg9wEAI60U--IJmGmvSJ-Ebjy_I2OYU-CUrA7szMFPYfKcczkziwTfDbaTJAZqUYnOmvXsUQn0NsRp0LzThtIJOajD5bYX4Zq3nGe290o9iyF65RJD-PEibnubsY924tRMYMup1WVFNtP6cXqbiWifOcI1IBI2ayc9OVkz7CcaTdXfIJQJuZvL9ed18nxY2th4gSfqrOR3pHeqvSA3wsY7sY',
        imageAlt: 'Luxury modern home with pool',
        beds: 4,
        baths: 3,
        sqft: '2,500',
        status: 'active',
    },
];

function createPriceIcon(priceShort: string, isActive: boolean) {
    const padding = isActive
        ? 'padding:10px 24px;font-size:14px;'
        : 'padding:8px 20px;font-size:12px;';
    const ring = isActive
        ? 'box-shadow:0 20px 25px -5px rgba(0,0,0,0.15),0 0 0 4px rgba(255,255,255,0.6);transform:scale(1.1);'
        : 'box-shadow:0 4px 12px rgba(0,0,0,0.15);';

    const html = `<div style="display:inline-block;background:#000;color:#fff;font-weight:700;${padding}border-radius:9999px;${ring}cursor:pointer;white-space:nowrap;font-family:'Inter',sans-serif;text-align:center;letter-spacing:0.02em;">${priceShort}</div>`;

    return L.divIcon({
        className: 'price-marker',
        html,
        iconSize: [0, 0],
        iconAnchor: [0, 15],
    });
}

export default function PropertyMap() {
    const mapRef = useRef<L.Map | null>(null);
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const [selectedProperty, setSelectedProperty] = useState<MapPropertyData | null>(PROPERTIES[3]);
    const markersRef = useRef<L.Marker[]>([]);

    const updateMarkerStyles = (activeId: number) => {
        markersRef.current.forEach((marker, index) => {
            const prop = PROPERTIES[index];
            marker.setIcon(createPriceIcon(prop.priceShort, prop.id === activeId));
        });
    };

    useEffect(() => {
        if (!mapContainerRef.current || mapRef.current) return;

        const map = L.map(mapContainerRef.current, {
            center: [34.0585, -118.3755],
            zoom: 13,
            zoomControl: false,
            attributionControl: false,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
        }).addTo(map);

        mapRef.current = map;

        PROPERTIES.forEach((prop) => {
            const icon = createPriceIcon(prop.priceShort, prop.id === 4);
            const marker = L.marker([prop.lat, prop.lng], { icon }).addTo(map);
            marker.on('click', () => {
                setSelectedProperty(prop);
                updateMarkerStyles(prop.id);
            });
            markersRef.current.push(marker);
        });

        return () => {
            map.remove();
            mapRef.current = null;
            markersRef.current = [];
        };
    }, []);

    const handleZoomIn = () => mapRef.current?.zoomIn();
    const handleZoomOut = () => mapRef.current?.zoomOut();
    const handleLocate = () => {
        mapRef.current?.locate({ setView: true, maxZoom: 16 });
    };

    const handleClosePopup = () => {
        setSelectedProperty(null);
        updateMarkerStyles(-1);
    };

    return (
        <UserLayout title="Map View — Property." fullScreen>
            <MapFilterBar />

            <div className="relative flex-1 overflow-hidden">
                {/* Leaflet Map Container */}
                <div ref={mapContainerRef} style={{ position: 'absolute', inset: 0, zIndex: 0 }} />

                {/* Property Popup */}
                {selectedProperty && (
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            zIndex: 1000,
                            display: 'flex',
                            justifyContent: 'center',
                            paddingTop: 24,
                            pointerEvents: 'none',
                        }}
                    >
                        <div style={{ pointerEvents: 'auto', alignSelf: 'flex-start' }}>
                            <PropertyPopup property={selectedProperty} onClose={handleClosePopup} />
                        </div>
                    </div>
                )}

                {/* Map Controls */}
                <MapControls onZoomIn={handleZoomIn} onZoomOut={handleZoomOut} onLocate={handleLocate} />

                {/* Legend */}
                <MapLegend />
            </div>
        </UserLayout>
    );
}
