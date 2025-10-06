import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Coffee, Sparkles } from "lucide-react";
import packageImage from "@assets/stock_images/coffee_bag_packaging_b6c6ae84.jpg";

interface Product {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  price: string;
  weight: string;
  flavorNotes: string;
  roast: string;
  grind: string;
  origin: string;
  elevation: string;
  processing: string;
  isPremium: boolean;
}

export default function ProductsSection() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const products: Product[] = [
    {
      id: "arabica",
      title: "ARABICA GOLD RANGE",
      subtitle: "Premium highland beans with notes of dark chocolate and caramel",
      description: "Our flagship premium offering",
      fullDescription:
        "Sourced from the highest elevations of Sakleshpur's Western Ghats, these 100% Arabica beans are handpicked at peak ripeness and slow-roasted to preserve their natural oils. The result is a complex flavor profile with notes of dark chocolate, caramel, and subtle floral undertones. Perfect for French press, pour-over, or espresso lovers seeking luxury in every cup.",
      price: "₹849",
      weight: "500g",
      flavorNotes: "Dark Chocolate, Caramel, Floral",
      roast: "Medium-Dark",
      grind: "Whole Bean (can be ground to order)",
      origin: "Sakleshpur, Western Ghats, Karnataka",
      elevation: "1100-1200m above sea level",
      processing: "Washed & Sun-dried",
      isPremium: true,
    },
    {
      id: "regular",
      title: "REGULAR BREW RANGE",
      subtitle: "Smooth everyday blend perfect for all brewing methods",
      description: "Exceptional quality for daily enjoyment",
      fullDescription:
        "Our smooth everyday blend is meticulously crafted from a selection of high-quality beans grown at optimal elevations. Offering a balanced and consistent flavor profile with nutty, earthy notes and a hint of mild citrus, it delivers a satisfying coffee experience without overwhelming the palate. Perfect for drip coffee, percolator, or espresso machines for a robust start to your day.",
      price: "₹599",
      weight: "500g",
      flavorNotes: "Nutty, Earthy, Mild Citrus",
      roast: "Medium",
      grind: "Ground (suitable for all brewing methods)",
      origin: "Sakleshpur, Western Ghats, Karnataka",
      elevation: "900-1000m above sea level",
      processing: "Monsoon-processed",
      isPremium: false,
    },
  ];

  return (
    <section id="products" className="py-20 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-4">
            OUR PRODUCTS
          </h2>
          <p className="text-muted-foreground text-lg">
            Crafted with passion, delivered with pride
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {products.map((product) => (
            <Card
              key={product.id}
              className="p-8 hover-elevate active-elevate-2 cursor-pointer transition-all hover:shadow-xl"
              onClick={() => setSelectedProduct(product)}
              data-testid={`product-card-${product.id}`}
            >
              <div className="relative mb-6">
                <div className="w-40 h-40 mx-auto bg-gradient-to-br from-chart-1 to-chart-3 rounded-md flex items-center justify-center animate-float">
                  <Coffee className="w-20 h-20 text-primary" />
                </div>
                {product.isPremium && (
                  <Badge className="absolute top-0 right-0 bg-primary text-primary-foreground">
                    <Sparkles className="w-3 h-3 mr-1" />
                    Premium
                  </Badge>
                )}
              </div>

              <h3 className="font-serif text-2xl font-semibold text-foreground mb-3 text-center">
                {product.title}
              </h3>
              <p className="text-muted-foreground text-center mb-4">
                {product.subtitle}
              </p>
              <div className="text-center">
                <span className="text-3xl font-bold text-primary">{product.price}</span>
                <span className="text-muted-foreground ml-2">({product.weight})</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif text-3xl">
              {selectedProduct?.title}
            </DialogTitle>
          </DialogHeader>

          <div className="grid md:grid-cols-2 gap-8 mt-4">
            <div className="space-y-4">
              <div className="relative h-96 rounded-md overflow-hidden">
                <img
                  src={packageImage}
                  alt="Coffee packaging"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-muted-foreground mb-2">{selectedProduct?.weight}</p>
                <p className="text-lg leading-relaxed">{selectedProduct?.fullDescription}</p>
              </div>

              <div className="text-4xl font-bold text-primary">
                {selectedProduct?.price}
              </div>

              <div className="space-y-3 border-t pt-6">
                <div>
                  <span className="font-semibold text-foreground">Flavor Notes: </span>
                  <span className="text-muted-foreground">{selectedProduct?.flavorNotes}</span>
                </div>
                <div>
                  <span className="font-semibold text-foreground">Roast Level: </span>
                  <span className="text-muted-foreground">{selectedProduct?.roast}</span>
                </div>
                <div>
                  <span className="font-semibold text-foreground">Grind: </span>
                  <span className="text-muted-foreground">{selectedProduct?.grind}</span>
                </div>
                <div>
                  <span className="font-semibold text-foreground">Origin: </span>
                  <span className="text-muted-foreground">{selectedProduct?.origin}</span>
                </div>
                <div>
                  <span className="font-semibold text-foreground">Elevation: </span>
                  <span className="text-muted-foreground">{selectedProduct?.elevation}</span>
                </div>
                <div>
                  <span className="font-semibold text-foreground">Processing: </span>
                  <span className="text-muted-foreground">{selectedProduct?.processing}</span>
                </div>
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={() => console.log("Order:", selectedProduct?.id)}
                data-testid="button-order-product"
              >
                ORDER NOW
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
