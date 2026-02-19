import { Head } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';

import LandingFooter from '@/components/landing/landing-footer';
import LandingHeader from '@/components/landing/landing-header';

interface UserLayoutProps extends PropsWithChildren {
    title?: string;
    fullScreen?: boolean;
    noFooter?: boolean;
    noPadding?: boolean;
}

export default function UserLayout({
    title,
    children,
    fullScreen = false,
    noFooter = false,
    noPadding = false,
}: UserLayoutProps) {
    return (
        <div
            className={`flex flex-col antialiased ${fullScreen ? 'h-screen overflow-hidden' : 'min-h-screen'}`}
            style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#fff', color: '#111318' }}
        >
            <Head title={title} />

            <LandingHeader />

            {fullScreen ? (
                <div className="flex flex-1 flex-col overflow-hidden">
                    {children}
                </div>
            ) : noPadding ? (
                <main className="grow">
                    {children}
                </main>
            ) : (
                <main className="container mx-auto w-full grow px-4 py-8 sm:px-6 lg:px-8">
                    {children}
                </main>
            )}

            {!fullScreen && !noFooter && <LandingFooter />}
        </div>
    );
}
