import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import brewingImage from "@assets/stock_images/coffee_brewing_pour__1c102c81.jpg";

export default function BrewingGuideSection() {
  const methods = [
    {
      name: "French Press",
      grind: "Coarse",
      ratio: "1:15",
      time: "4 minutes",
      temp: "93-96°C",
      description: "Best for: Full-bodied, rich flavor. Perfect for our Arabica Gold.",
    },
    {
      name: "Pour Over",
      grind: "Medium-Fine",
      ratio: "1:16",
      time: "3-4 minutes",
      temp: "90-93°C",
      description: "Best for: Clean, bright flavors. Highlights citrus notes beautifully.",
    },
    {
      name: "Espresso",
      grind: "Fine",
      ratio: "1:2",
      time: "25-30 seconds",
      temp: "90-95°C",
      description: "Best for: Intense, concentrated flavor. Creates perfect crema.",
    },
    {
      name: "Cold Brew",
      grind: "Extra Coarse",
      ratio: "1:8",
      time: "12-24 hours",
      temp: "Room temp",
      description: "Best for: Smooth, sweet flavor. Low acidity, naturally sweet.",
    },
  ];

  return (
    <section id="brewing" className="py-20 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-4">
            BREWING GUIDE
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Unlock the full potential of your Kahwaé Gold coffee with these expert brewing methods
          </p>
        </div>

        <div className="mb-16">
          <div className="relative h-96 rounded-md overflow-hidden shadow-xl">
            <img
              src={brewingImage}
              alt="Coffee brewing methods"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent flex items-end">
              <div className="p-8 text-white">
                <h3 className="font-serif text-3xl font-bold mb-2">
                  The Perfect Cup Awaits
                </h3>
                <p className="text-white/90 text-lg">
                  Every brewing method brings out different notes in our coffee
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {methods.map((method, index) => (
            <Card
              key={index}
              className="p-6 hover-elevate"
              data-testid={`brewing-method-${index}`}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  {method.name}
                </h3>
                <Badge variant="secondary">{method.grind}</Badge>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Coffee:Water</p>
                  <p className="font-semibold text-foreground">{method.ratio}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Time</p>
                  <p className="font-semibold text-foreground">{method.time}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Temperature</p>
                  <p className="font-semibold text-foreground">{method.temp}</p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">{method.description}</p>
            </Card>
          ))}
        </div>

        <Card className="bg-accent p-8">
          <div className="text-center max-w-3xl mx-auto">
            <h4 className="font-serif text-2xl font-semibold text-foreground mb-4">
              Pro Tips for the Perfect Brew
            </h4>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <h5 className="font-semibold text-foreground mb-2">Use Fresh Water</h5>
                <p className="text-sm text-muted-foreground">
                  Always use filtered water for the cleanest taste
                </p>
              </div>
              <div>
                <h5 className="font-semibold text-foreground mb-2">Grind Fresh</h5>
                <p className="text-sm text-muted-foreground">
                  Grind beans just before brewing for maximum aroma
                </p>
              </div>
              <div>
                <h5 className="font-semibold text-foreground mb-2">Store Properly</h5>
                <p className="text-sm text-muted-foreground">
                  Keep beans in an airtight container away from light
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
