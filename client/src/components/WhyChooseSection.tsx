import { Card } from "@/components/ui/card";
import { Sprout, CloudRain, Handshake, Award, Sun, Coffee } from "lucide-react";

export default function WhyChooseSection() {
  const features = [
    {
      icon: Sprout,
      title: "Estate Grown",
      description:
        "Cultivated on family-owned estates in Sakleshpur, where every plant receives personal attention and care from experienced farmers.",
    },
    {
      icon: CloudRain,
      title: "Monsoon Processed",
      description:
        "Our unique monsoon processing method exposes beans to moisture-laden winds, creating a distinctive flavor profile unique to the region.",
    },
    {
      icon: Handshake,
      title: "Direct Trade",
      description:
        "We work directly with farmers, ensuring fair prices, sustainable practices, and the highest quality beans from harvest to cup.",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description:
        "Only the finest Arabica varietals (S795, Kent, Cauvery) handpicked at peak ripeness for exceptional taste and aroma.",
    },
    {
      icon: Sun,
      title: "Shade Grown",
      description:
        "Our coffee grows naturally under native tree canopies, protecting biodiversity and producing beans with complex, nuanced flavors.",
    },
    {
      icon: Coffee,
      title: "Small Batch Roasting",
      description:
        "Each batch is carefully roasted to perfection, preserving the unique characteristics and natural oils of our highland beans.",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-4">
            WHY CHOOSE KAHWAÉ GOLD
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every cup tells a story of heritage, sustainability, and uncompromising quality
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-8 hover-elevate transition-all"
                data-testid={`feature-card-${index}`}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
