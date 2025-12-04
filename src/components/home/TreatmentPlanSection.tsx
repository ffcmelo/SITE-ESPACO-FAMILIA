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

        {/* Timeline */}
        <div className="relative">
          {/* Connector line - desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-secondary via-accent to-secondary transform -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Card */}
                <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 h-full border border-primary-foreground/20 hover:bg-primary-foreground/15 transition-all duration-300">
                  {/* Number */}
                  <span className="font-heading text-5xl text-secondary/30 absolute top-4 right-4">
                    {step.number}
                  </span>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6 relative z-10">
                    <step.icon className="w-7 h-7 text-secondary-foreground" />
                  </div>

                  <h3 className="font-heading text-xl text-primary-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="font-body text-primary-foreground/70 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector dot - desktop */}
                <div className="hidden lg:block absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-primary" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TreatmentPlanSection;
