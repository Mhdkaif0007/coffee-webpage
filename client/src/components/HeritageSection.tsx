import { Card } from "@/components/ui/card";
import { MapPin, Mountain, CloudRain, Award } from "lucide-react";
import mapImage from "@assets/stock_images/map_india_karnataka__2970d169.jpg";
import cherriesImage from "@assets/stock_images/coffee_cherries_on_b_43fdf690.jpg";

export default function HeritageSection() {
  const highlights = [
    {
      icon: Mountain,
      title: "Elevation",
      value: "900-1200m",
      description: "Above sea level",
    },
    {
      icon: CloudRain,
      title: "Climate",
      value: "Monsoon-Influenced",
      description: "Tropical highlands",
    },
    {
      icon: MapPin,
      title: "Region",
      value: "Sakleshpur",
      description: "Western Ghats, Karnataka",
    },
    {
      icon: Award,
      title: "Varietals",
      value: "Premium Arabica",
      description: "S795, Kent, Cauvery",
    },
  ];

  return (
    <section id="heritage" className="py-20 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-4">
            HERITAGE & ORIGIN
          </h2>
          <p className="font-display text-primary text-xl md:text-2xl">
            From the Misty Peaks of Western Ghats
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6 animate-slide-in-left">
            <h3 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
              The Land of Coffee Excellence
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nestled in the biodiversity hotspot of the Western Ghats, Sakleshpur in Karnataka, India, has been nurturing exceptional coffee for generations. Our estates sit between 900-1200 meters above sea level, where the unique microclimate creates the perfect conditions for premium Arabica coffee.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The monsoon rains, mineral-rich volcanic soil, and shade from native trees create a symphony of flavors—notes of dark chocolate, subtle spices, and bright citrus—that make our coffee truly distinctive.
            </p>
            <div className="relative h-64 rounded-md overflow-hidden">
              <img
                src={cherriesImage}
                alt="Coffee cherries on branch"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="relative h-96 rounded-md overflow-hidden shadow-lg">
              <img
                src={mapImage}
                alt="Map showing Sakleshpur, Karnataka location"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="font-display text-xl mb-1">Sakleshpur</p>
                  <p className="text-sm text-white/80">Western Ghats, Karnataka, India</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card key={index} className="p-6 hover-elevate">
                    <Icon className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                    <p className="text-primary font-bold text-lg">{item.value}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        <Card className="bg-accent p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h4 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-4">
              Harvest Season: November to February
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              During the post-monsoon months, our skilled workers handpick only the ripest cherries at peak maturity. This selective harvesting, combined with our traditional washed and monsoon processing methods, ensures every bean reaches its full flavor potential.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
