import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import SmilePattern from "@/components/ui/SmilePattern";

const testimonials = [
  {
    name: "Maria Silva",
    text: "Fiz meu implante na Espaço Família e foi a melhor decisão! A equipe é super atenciosa e os profissionais são excepcionais. Recomendo de olhos fechados!",
    rating: 5,
    date: "Novembro 2024",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
  {
    name: "João Pereira",
    text: "O check-in digital facilitou muito minha vida. Cheguei na clínica e já estava tudo pronto. Atendimento impecável e ambiente muito acolhedor.",
    rating: 5,
    date: "Outubro 2024",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
  },
  {
    name: "Ana Beatriz",
    text: "Minha filha tinha muito medo de dentista, mas a Dra. Ana Paula conquistou ela logo na primeira consulta. Agora ela adora ir às consultas!",
    rating: 5,
    date: "Setembro 2024",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
  },
  {
    name: "Carlos Eduardo",
    text: "Finalizei meu tratamento ortodôntico e estou muito satisfeito com o resultado. A Dra. Mariana é uma excelente profissional, muito dedicada.",
    rating: 5,
    date: "Agosto 2024",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section id="depoimentos" className="relative py-20 lg:py-32 bg-muted/30 overflow-hidden">
      {/* Scattered Smile Pattern */}
      <SmilePattern variant="scattered" color="secondary" count={4} size="md" opacity={0.15} />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-4">
            O Que Nossos Pacientes{" "}
            <span className="text-accent">Dizem</span>
          </h2>
          <p className="font-body text-foreground/70">
            A satisfação dos nossos pacientes é nossa maior recompensa.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main testimonial */}
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-border/50 relative">
            {/* Quote icon */}
            <Quote className="absolute top-8 left-8 w-12 h-12 text-secondary/30" />

            <div className="flex flex-col md:flex-row gap-8 items-center">
              {/* Image */}
              <div className="flex-shrink-0">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-secondary"
                />
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                {/* Stars */}
                <div className="flex gap-1 justify-center md:justify-start mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-secondary text-secondary"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="font-body text-foreground/80 text-lg leading-relaxed mb-6">
                  "{testimonials[currentIndex].text}"
                </p>

                {/* Author */}
                <div>
                  <p className="font-heading text-primary">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="font-body text-foreground/50 text-sm">
                    {testimonials[currentIndex].date}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="rounded-full"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-primary w-8"
                      : "bg-primary/30 hover:bg-primary/50"
                  }`}
                  aria-label={`Ir para depoimento ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="rounded-full"
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
