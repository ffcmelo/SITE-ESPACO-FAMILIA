import { ClipboardList, ListChecks, FileCheck, HeartHandshake } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Avaliação Completa",
    description:
      "Check-in digital + primeira consulta com exames detalhados para entender sua saúde bucal.",
  },
  {
    number: "02",
    icon: ListChecks,
    title: "Definição de Prioridades",
    description:
      "Analisamos urgência, estética e funcionalidade para criar a melhor estratégia de tratamento.",
  },
  {
    number: "03",
    icon: FileCheck,
    title: "Apresentação do Plano",
    description:
      "Tratamentos, prazos e valores apresentados de forma clara e transparente.",
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Acompanhamento Contínuo",
    description:
      "Follow-up constante durante todo o processo para garantir os melhores resultados.",
  },
];

const TreatmentPlanSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl text-primary-foreground mb-4">
            Plano de Tratamento{" "}
            <span className="text-secondary">Personalizado</span>
          </h2>
          <p className="font-body text-primary-foreground/80">
            Priorizamos sua saúde bucal com clareza e transparência em cada
            etapa do processo.
          </p>
        </div>

        {/* Timeline - 2 columns on mobile, 4 on desktop */}
        <div className="relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Card */}
                <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-4 md:p-8 h-full border border-primary-foreground/20 hover:bg-primary-foreground/15 transition-all duration-300">
                  {/* Number */}
                  <span className="font-heading text-3xl md:text-5xl text-secondary/30 absolute top-2 right-2 md:top-4 md:right-4">
                    {step.number}
                  </span>

                  {/* Icon */}
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-secondary flex items-center justify-center mb-4 md:mb-6 relative z-10">
                    <step.icon className="w-5 h-5 md:w-7 md:h-7 text-secondary-foreground" />
                  </div>

                  <h3 className="font-heading text-sm md:text-xl text-primary-foreground mb-2 md:mb-3 leading-tight">
                    {step.title}
                  </h3>
                  <p className="font-body text-primary-foreground/70 text-xs md:text-sm leading-relaxed hidden md:block">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TreatmentPlanSection;