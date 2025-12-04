import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maria Lourdes",
    text: "Sempre tive medo de dentista, já por ter tido péssimas experiências, mas, na Clínica Odontológica Espaço Família, me senti acolhida, tratada com respeito e carinho, desde as secretárias até os profissionais da área que me atenderam com toda a calma, muito obrigada a Dra Fabiane, que colocou até música pra que eu pudesse relaxar.",
    rating: 5,
    date: "Há 10 semanas",
    initial: "M",
    avatarColor: "bg-cyan-500",
  },
  {
    name: "Luiz Andre Monteiro",
    text: "Eu gostaria muito de agradecer por tudo e parabenizar o Dr. Rodrigo excelente profissional, passou muita segurança e tbm a assistente foi muito top, na verdade todos na clínica das recepcionistas aos Doutores que me acompanharam, Muito obrigado a todos.",
    rating: 5,
    date: "Há 28 semanas",
    initial: "L",
    avatarColor: "bg-amber-500",
  },
  {
    name: "Jakeline Nascimento",
    text: "Quero deixar meu agradecimento a toda equipe da Clínica Odontológica Espaço Família. Principalmente a Dra. Fabiane, um ser humano ímpar. Difícil vc encontrar Profissionais qualificados e humanos...Super indico. Que Deus os abençoe grandemente.",
    rating: 5,
    date: "Há 37 semanas",
    initial: "J",
    avatarColor: "bg-emerald-500",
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
            Conheça pacientes que recuperaram seus sorrisos com a nossa equipe.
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
                <div
                  className={`w-12 h-12 rounded-full ${testimonial.avatarColor} flex items-center justify-center text-white font-heading text-lg`}
                >
                  {testimonial.initial}
                </div>
                <div>
                  <p className="font-heading text-primary text-sm">
                    {testimonial.name}
                  </p>
                  <p className="font-body text-accent text-xs">
                    {testimonial.date}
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
