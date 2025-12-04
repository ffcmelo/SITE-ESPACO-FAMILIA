import { Button } from "@/components/ui/button";
import SmilePattern from "@/components/ui/SmilePattern";

const ImplantsHero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&q=80')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <div className="max-w-4xl mx-auto space-y-8">
          <span className="inline-block font-body text-secondary text-sm uppercase tracking-widest animate-fade-in">
            Tratamento Especializado
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight animate-fade-in">
            Implantes Dentários: Recupere Seu Sorriso e Sua{" "}
            <span className="text-secondary">Confiança</span>
          </h1>
          <p
            className="font-body text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Tecnologia avançada e profissionais especializados para devolver a
            funcionalidade e estética do seu sorriso.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <Button variant="hero" size="xl" asChild>
              <a href="#contato-implantes">Avaliação Gratuita</a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <a href="#tipos-implantes">Conheça os Tipos</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(54 100% 97%)"
          />
        </svg>
      </div>
      
      {/* Smile Pattern */}
      <div className="absolute bottom-12 left-0 right-0 z-10 hidden md:block">
        <SmilePattern variant="sequence" color="secondary" count={7} size="md" opacity={0.8} className="justify-center" />
      </div>
    </section>
  );
};

export default ImplantsHero;
