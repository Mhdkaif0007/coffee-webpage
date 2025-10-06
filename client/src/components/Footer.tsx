import { Coffee } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Coffee className="w-10 h-10 text-primary" />
            <span className="font-serif text-3xl font-bold">
              KAHWAÉ <span className="text-primary">GOLD</span>
            </span>
          </div>
          
          <div className="relative w-24 h-32 mx-auto mb-6">
            <div className="absolute inset-0">
              <svg viewBox="0 0 100 150" className="w-full h-full">
                <ellipse cx="50" cy="130" rx="35" ry="8" fill="rgba(212, 175, 55, 0.2)" />
                
                <path
                  d="M 30 50 Q 30 30 50 30 Q 70 30 70 50 L 70 110 Q 70 130 50 130 Q 30 130 30 110 Z"
                  fill="rgba(139, 69, 19, 0.3)"
                  stroke="rgba(212, 175, 55, 0.6)"
                  strokeWidth="2"
                />
                
                <ellipse cx="50" cy="50" rx="20" ry="6" fill="rgba(101, 67, 33, 0.8)" />
                
                <path
                  d="M 40 20 Q 45 10 50 15 Q 55 10 60 20"
                  fill="none"
                  stroke="rgba(212, 175, 55, 0.4)"
                  strokeWidth="2"
                  className="animate-steam"
                />
                <path
                  d="M 45 25 Q 48 15 50 20 Q 52 15 55 25"
                  fill="none"
                  stroke="rgba(212, 175, 55, 0.4)"
                  strokeWidth="2"
                  className="animate-steam"
                  style={{ animationDelay: "1s" }}
                />
              </svg>
            </div>
          </div>

          <h3 className="font-serif text-2xl font-bold mb-4">THANK YOU</h3>
          <p className="text-white/80 mb-6">
            For choosing Kahwaé Gold. Every cup is a celebration of heritage and quality.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <span className="flex items-center gap-2">
              <span className="text-primary">📞</span> +91 7676747784
            </span>
            <span className="flex items-center gap-2">
              <span className="text-primary">🌐</span> www.kahwae.com
            </span>
            <span className="flex items-center gap-2">
              <span className="text-primary">📍</span> Sakleshpur, Karnataka
            </span>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Kahwaé Gold. All rights reserved.</p>
          <p className="mt-2">Crafted with passion in the Western Ghats of India</p>
        </div>
      </div>
    </footer>
  );
}
