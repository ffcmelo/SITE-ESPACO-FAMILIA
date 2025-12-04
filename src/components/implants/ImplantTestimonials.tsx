import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Roberto Almeida",
    text: "Perdi meus dentes há anos e vivia constrangido. Fiz o protocolo all-on-4 e minha vida mudou completamente. Voltar a sorrir e comer de tudo é impagável!",
    rating: 5,
    procedure: "Protocolo All-on-4",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
  },
  {
    name: "Sandra Martins",
    text: "Tinha muito medo de cirurgia, mas o Dr. Ricardo me deixou super tranquila. O procedimento foi rápido e a recuperação muito melhor do que imaginei.",
    rating: 5,
    procedure: "Implante Unitário",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    name: "Paulo César",
    text: "Pesquisei várias clínicas antes de decidir pela OdontoVida. A estrutura, tecnologia e atendimento são realmente diferenciados. Super recomendo!",
    rating: 5,
    procedure: "Implantes Múltiplos",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
  },
];

const ImplantTestimonials = () => {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-4">
            Histórias de <span className="text-accent">Transformação</span>
          </h2>
          <p className="font-body text-foreground/70">
            Conheça pacientes que recuperaram seus sorrisos com implantes.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-8 card-hover border border-border/50 relative"
            >
              {/* Quote icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-secondary/20" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-secondary text-secondary"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="font-body text-foreground/80 leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-secondary"
                />
                <div>
                  <p className="font-heading text-primary text-sm">
                    {testimonial.name}
                  </p>
                  <p className="font-body text-accent text-xs">
                    {testimonial.procedure}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImplantTestimonials;
