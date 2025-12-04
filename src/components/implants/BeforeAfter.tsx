import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const cases = [
  {
    id: 1,
    before: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80",
    after: "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=600&q=80",
    description: "Implante unitário - Dente anterior",
    duration: "4 meses de tratamento",
  },
  {
    id: 2,
    before: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80",
    after: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80",
    description: "Protocolo total - Arcada superior",
    duration: "6 meses de tratamento",
  },
  {
    id: 3,
    before: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&q=80",
    after: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
    description: "All-on-4 - Reabilitação completa",
    duration: "5 meses de tratamento",
  },
];

const BeforeAfter = () => {
  const [currentCase, setCurrentCase] = useState(0);
  const [showAfter, setShowAfter] = useState(false);

  const nextCase = () => {
    setCurrentCase((prev) => (prev + 1) % cases.length);
    setShowAfter(false);
  };

  const prevCase = () => {
    setCurrentCase((prev) => (prev - 1 + cases.length) % cases.length);
    setShowAfter(false);
  };

  return (
    <section className="py-20 lg:py-32 bg-primary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl text-primary-foreground mb-4">
            Antes e <span className="text-secondary">Depois</span>
          </h2>
          <p className="font-body text-primary-foreground/80">
            Resultados reais de pacientes que transformaram seus sorrisos com
            implantes.
          </p>
        </div>

        {/* Gallery */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Image container */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video">
              <img
                src={showAfter ? cases[currentCase].after : cases[currentCase].before}
                alt={`${showAfter ? "Depois" : "Antes"} - ${cases[currentCase].description}`}
                className="w-full h-full object-cover transition-opacity duration-500"
              />

              {/* Label */}
              <div className="absolute top-4 left-4 bg-primary/80 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="font-heading text-primary-foreground text-sm">
                  {showAfter ? "DEPOIS" : "ANTES"}
                </span>
              </div>

              {/* Toggle button */}
              <button
                onClick={() => setShowAfter(!showAfter)}
                className="absolute bottom-4 right-4 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-heading text-sm hover:bg-secondary/90 transition-colors"
              >
                Ver {showAfter ? "Antes" : "Depois"}
              </button>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <Button
                variant="outline"
                size="icon"
                onClick={prevCase}
                className="rounded-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              <div className="text-center">
                <p className="font-heading text-primary-foreground">
                  {cases[currentCase].description}
                </p>
                <p className="font-body text-primary-foreground/60 text-sm">
                  {cases[currentCase].duration}
                </p>
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextCase}
                className="rounded-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-4">
              {cases.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentCase(index);
                    setShowAfter(false);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === currentCase
                      ? "bg-secondary w-8"
                      : "bg-primary-foreground/30 hover:bg-primary-foreground/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
