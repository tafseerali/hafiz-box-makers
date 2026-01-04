import Navbar from '@/components/Navbar';
import HeroSplit from '@/components/HeroSplit'; // Modern Redesign
import IndustryGrid from '@/components/IndustryGrid';
import WorkflowSteps from '@/components/WorkflowSteps';
import StatsSection from '@/components/StatsSection';
import PortfolioGrid from '@/components/PortfolioGrid';
import FeaturedCategories from '@/components/FeaturedCategories';
import WhyChooseUs from '@/components/WhyChooseUs';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export default function Home() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <HeroSplit />
            <StatsSection />
            <FeaturedCategories />
            <WhyChooseUs />
            <IndustryGrid />
            <WorkflowSteps />
            <Testimonials />
            <PortfolioGrid />
            <Footer />
        </main>
    );
}
