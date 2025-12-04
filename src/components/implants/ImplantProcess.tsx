import {
  Stethoscope,
  Syringe,
  Timer,
  Crown,
  HeartPulse,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Stethoscope,
    title: "Consulta e Planejamento",
    description:
      "Avaliação completa com exames de imagem 3D para planejamento preciso do seu caso.",
    duration: "1-2 consultas",
  },
  {
    number: "02",
    icon: Syringe,
    title: "Cirurgia de Implante",
    description:
      "Procedimento minimamente invasivo com anestesia local e técnicas avançadas.",
    duration: "1-2 horas",
  },
  {
    number: "03",
    icon: Timer,
    title: "Osseointegração",
    description:
      "Período de cicatrização onde o implante se integra ao osso, criando base sólida.",
    duration: "3-6 meses",
  },
  {
    number: "04",
    icon: Crown,
    title: "Colocação da Prótese",
    description:
      "Instalação da coroa ou prótese personalizada, devolvendo função e estética.",
    duration: "1-2 consultas",
  },
  {
    number: "05",
    icon: HeartPulse,
    title: "Acompanhamento",
    description:
      "Consultas de manutenção para garantir a longevidade e saúde do seu implante.",
    duration: "Contínuo",
  },
];

const ImplantProcess = () => {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-4">
            Processo <span className="text-accent">Passo a Passo</span>
          </h2>
          <p className="font-body text-foreground/70">
            Conheça todas as etapas do tratamento com implantes dentários.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connector line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-secondary via-accent to-secondary transform lg:-translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative flex items-start gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? "lg:text-right lg:pr-16" : "lg:text-left lg:pl-16"
                  } ml-16 lg:ml-0`}
                >
                  <div className="bg-card p-6 rounded-2xl shadow-lg border border-border/50 card-hover">
                    <span className="font-heading text-4xl text-secondary/30">
                      {step.number}
                    </span>
                    <h3 className="font-heading text-xl text-primary mt-2">
                      {step.title}
                    </h3>
                    <p className="font-body text-foreground/70 text-sm mt-2 leading-relaxed">
                      {step.description}
                    </p>
                    <span className="inline-block font-body text-accent text-xs mt-4 bg-accent/10 px-3 py-1 rounded-full">
                      {step.duration}
                    </span>
                  </div>
                </div>

                {/* Icon */}
                <div className="absolute left-4 lg:left-1/2 transform lg:-translate-x-1/2 w-10 h-10 rounded-full bg-secondary flex items-center justify-center shadow-lg z-10">
                  <step.icon className="w-5 h-5 text-secondary-foreground" />
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden lg:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImplantProcess;
