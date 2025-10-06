import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HeritageSection from "@/components/HeritageSection";
import AboutSection from "@/components/AboutSection";
import ProductsSection from "@/components/ProductsSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import BrewingGuideSection from "@/components/BrewingGuideSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const handleCTAClick = () => {
    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection onCTAClick={handleCTAClick} />
      <HeritageSection />
      <AboutSection />
      <ProductsSection />
      <WhyChooseSection />
      <BrewingGuideSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
