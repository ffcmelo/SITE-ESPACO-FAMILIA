import { Button } from "@/components/ui/button";
import { Play, Pause } from "lucide-react";
import { useState, useRef } from "react";
import WaveDecoration from "@/components/ui/WaveDecoration";
import SmilePattern from "@/components/ui/SmilePattern";
const HeroSection = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80"
      >
        <source
          src="https://cdn.pixabay.com/vimeo/328940142/dental-22382.mp4?width=1280&hash=1b8a8b8c8d8e8f909192939495969798"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight animate-fade-in">
            Seu sorriso merece o{" "}
            <span className="text-secondary">melhor cuidado</span>
          </h1>
          <p
            className="font-body text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto animate-fade-in"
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
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <a href="#diferenciais">Conheça a Clínica</a>
            </Button>
          </div>
        </div>

        {/* Video Control */}
        <button
          onClick={toggleVideo}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
          aria-label={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-primary-foreground" />
          ) : (
            <Play className="w-5 h-5 text-primary-foreground" />
          )}
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 animate-float z-10">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Wave Decoration */}
      <WaveDecoration variant="bottom" color="background" />
      
      {/* Smile Pattern */}
      <div className="absolute bottom-8 left-0 right-0 z-10 hidden md:block">
        <SmilePattern variant="sequence" color="secondary" count={7} size="sm" opacity={0.6} className="justify-center" />
      </div>
    </section>
  );
};

export default HeroSection;
