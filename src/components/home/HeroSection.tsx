import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import WaveDecoration from "@/components/ui/WaveDecoration";
import SmilePattern from "@/components/ui/SmilePattern";

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&q=80",
    alt: "Sorriso de paciente satisfeito"
  },
  {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80",
    alt: "Consultório odontológico moderno"
  },
  {
    src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&q=80",
    alt: "Equipe odontológica profissional"
  },
  {
    src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1920&q=80",
    alt: "Tecnologia moderna em odontologia"
  },
  {
    src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=1920&q=80",
    alt: "Ambiente acolhedor da clínica"
  },
  {
    src: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=1920&q=80",
    alt: "Tratamento odontológico de qualidade"
  }
];

const HeroSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Auto-play functionality
  useEffect(() => {
    if (!emblaApi || isPaused) return;
    
    const autoplayInterval = setInterval(() => {
      emblaApi.scrollNext();
    }, 6000); // 6 seconds per image

    return () => clearInterval(autoplayInterval);
  }, [emblaApi, isPaused]);

  return (
    <section 
      className="relative h-[50vh] md:h-[70vh] min-h-[400px] flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Image Slideshow */}
      <div className="absolute inset-0 overflow-hidden" ref={emblaRef}>
        <div className="flex h-full">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] min-w-0 h-full relative"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Smile Pattern Top Decoration - HIGH visibility */}
      <div className="absolute top-4 md:top-8 left-0 right-0 z-10 flex justify-center">
        <SmilePattern variant="sequence" color="secondary" count={5} size="md" opacity={0.85} />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-primary/50" />

      {/* Scattered Smile Pattern Background - SUBTLE */}
      <SmilePattern 
        variant="scattered" 
        color="secondary" 
        count={4} 
        size="md" 
        opacity={0.12} 
        className="z-[1]"
      />

      {/* Navigation Arrows */}
      <button
        onClick={scrollPrev}
        className="absolute left-4 md:left-8 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
        aria-label="Imagem anterior"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-4 md:right-8 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
        aria-label="Próxima imagem"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
      </button>

      {/* Content with Glass Effect */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8 backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight animate-fade-in drop-shadow-lg">
            Seu sorriso merece o{" "}
            <span className="text-secondary drop-shadow-md">melhor cuidado</span>
          </h1>
          <p
            className="font-body text-lg md:text-xl text-primary-foreground/95 max-w-2xl mx-auto animate-fade-in drop-shadow-md"
            style={{ animationDelay: "0.2s" }}
          >
            Odontologia humanizada com tecnologia de ponta para transformar seu
            sorriso e sua qualidade de vida.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <Button variant="hero" size="xl" asChild>
              <a href="#contato">Agendar Consulta</a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary backdrop-blur-sm"
              asChild
            >
              <a href="#diferenciais">Conheça a Clínica</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Dots Navigation */}
      <div className="absolute bottom-20 md:bottom-24 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === selectedIndex
                ? "bg-secondary w-8"
                : "bg-primary-foreground/50 hover:bg-primary-foreground/70"
            }`}
            aria-label={`Ir para imagem ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float z-10">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Wave Decoration */}
      <WaveDecoration variant="bottom" color="background" />
    </section>
  );
};

export default HeroSection;
