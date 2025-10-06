import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@assets/stock_images/coffee_plantation_mi_55edbab5.jpg";

interface HeroSectionProps {
  onCTAClick?: () => void;
}

export default function HeroSection({ onCTAClick }: HeroSectionProps) {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(44, 24, 16, 0.85) 0%, rgba(139, 69, 19, 0.65) 50%, rgba(44, 24, 16, 0.85) 100%), url(${heroImage})`,
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto animate-fade-in">
        <h1 className="font-serif italic text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Where Coffee Meets Royalty
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Indulge in the rich aroma and bold taste of premium Arabica from the misty highlands of Sakleshpur, Western Ghats, Karnataka
        </p>
        <Button
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg px-8 py-6 rounded-md transition-transform hover:scale-105"
          onClick={onCTAClick}
          data-testid="cta-button-hero"
        >
          DISCOVER OUR COFFEE
        </Button>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-8 h-8 text-primary" />
        </div>
      </div>
    </section>
  );
}
