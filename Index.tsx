import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TaglineSection from "@/components/TaglineSection";
import WhyJoinUs from "@/components/WhyJoinUs";
import EUTradeSection from "@/components/EUTradeSection";
import FeaturedListings from "@/components/FeaturedListings";
import HowItWorks from "@/components/HowItWorks";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <WhyJoinUs />
      <TaglineSection />
      <EUTradeSection />
      <FeaturedListings />
      <HowItWorks />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
