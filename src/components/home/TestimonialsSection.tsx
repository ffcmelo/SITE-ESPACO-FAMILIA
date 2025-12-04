import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Ana Lucia Gitahy",
    text: "Ótima",
    rating: 5,
    date: "Há 5 dias",
    initial: "A",
    avatarColor: "bg-pink-500",
  },
  {
    name: "Anderson",
    text: "Ambiente familiar e aconchegante, profissionais competentes e atenciosos. Adorei a clínica!",
    rating: 5,
    date: "Há 1 semana",
    initial: "A",
    avatarColor: "bg-blue-500",
  },
  {
    name: "Márcia Gonçalves",
    text: "Ótimo atendimento, sempre saio satisfeita. A equipe é muito atenciosa e competente. Recomendo!",
    rating: 5,
    date: "Há 2 semanas",
    initial: "M",
    avatarColor: "bg-purple-500",
  },
  {
    name: "Kelvyn Nascimento",
    text: "Atendimento sempre muito bom. Parabéns a toda equipe!",
    rating: 5,
    date: "Há 3 semanas",
    initial: "K",
    avatarColor: "bg-green-500",
  },
  {
    name: "José Vilar",
    text: "Muito bom atendimento! Profissionais excelentes e atenciosos.",
    rating: 5,
    date: "Há 1 mês",
    initial: "J",
    avatarColor: "bg-orange-500",
  },
  {
    name: "Jonatas Nascimento",
    text: "Atendimento excepcional! Muito satisfeito com o tratamento.",
    rating: 5,
    date: "Há 1 mês",
    initial: "J",
    avatarColor: "bg-teal-500",
  },
  {
    name: "Marcia dos Santos",
    text: "Excelente clínica! Profissionais muito competentes e ambiente muito agradável.",
    rating: 5,
    date: "Há 2 meses",
    initial: "M",
    avatarColor: "bg-rose-500",
  },
  {
    name: "Rosana Alves",
    text: "Maravilhoso! Atendimento de primeira qualidade. Super recomendo!",
    rating: 5,
    date: "Há 2 meses",
    initial: "R",
    avatarColor: "bg-indigo-500",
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
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-4">
            O Que Nossos Pacientes{" "}
            <span className="text-accent">Dizem</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
              ))}
            </div>
            <span className="font-heading text-primary text-lg">4,9</span>
            <span className="font-body text-foreground/60 text-sm">(527 avaliações no Google)</span>
          </div>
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
              {/* Avatar with Initial */}
              <div className="flex-shrink-0">
                <div
                  className={`w-24 h-24 rounded-full flex items-center justify-center text-white text-3xl font-bold border-4 border-secondary ${testimonials[currentIndex].avatarColor}`}
                >
                  {testimonials[currentIndex].initial}
                </div>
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
