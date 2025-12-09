import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import QuickStats from "@/components/QuickStats";
import AboutSpotlight from "@/components/AboutSpotlight";
import ProgramsServices from "@/components/ProgramsServices";
import FeaturedTalents from "@/components/FeaturedTalents";
import TrendingInnovations from "@/components/TrendingInnovations";
import UpcomingEvents from "@/components/UpcomingEvents";
import LatestNews from "@/components/LatestNews";
import PartnersSponsors from "@/components/PartnersSponsors";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroCarousel />
      <QuickStats />
      <AboutSpotlight />
      <ProgramsServices />
      <FeaturedTalents />
      <TrendingInnovations />
      <UpcomingEvents />
      <LatestNews />
      <PartnersSponsors />
      <Newsletter />
      <Footer />
    </main>
  );
};

export default Index;
