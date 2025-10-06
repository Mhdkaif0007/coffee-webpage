import beansImage from "@assets/stock_images/coffee_beans_roasted_ebe8f7c9.jpg";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-4">
            ABOUT US
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="font-serif text-3xl md:text-4xl font-semibold text-chart-1">
              THE SPIRIT OF KAHWAÉ GOLD
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Born from a passion for the perfect brew, Kahwaé Gold brings together centuries-old tradition and modern craftsmanship. Our beans are handpicked from the finest estates in Sakleshpur's Western Ghats and roasted to perfection to bring out deep, satisfying flavors.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you're sipping on our luxurious Arabica Gold or enjoying the everyday delight of our Regular Brew, every cup is a promise of quality. We work directly with local farmers, ensuring fair trade practices and sustainable cultivation methods that protect the Western Ghats' precious ecosystem.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Each batch is carefully roasted in small quantities to preserve the unique characteristics of our highland-grown beans—the hints of chocolate, the subtle spice notes, and the bright citrus undertones that make our coffee unmistakable.
            </p>
          </div>

          <div className="relative">
            <div className="relative h-[500px] rounded-md overflow-hidden shadow-2xl">
              <img
                src={beansImage}
                alt="Premium roasted coffee beans"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full animate-float" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-chart-2/10 rounded-full animate-float" style={{ animationDelay: "1s" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
