import CtaSection from '@/components/landing/cta-section';
import FeaturedProperties from '@/components/landing/featured-properties';
import HeroSearch from '@/components/landing/hero-search';
import WhyChooseUs from '@/components/landing/why-choose-us';
import UserLayout from '@/layouts/user-layout';

export default function LandingPage() {
    return (
        <UserLayout title="Property. - Find Your Dream Home" noPadding>
            <HeroSearch />
            <FeaturedProperties />
            <WhyChooseUs />
            <CtaSection />
        </UserLayout>
    );
}
