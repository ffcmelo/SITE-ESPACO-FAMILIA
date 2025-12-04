import {
  Cpu,
  Heart,
  ClipboardCheck,
  Users,
  Award,
  Clock,
} from "lucide-react";
import WaveDecoration from "@/components/ui/WaveDecoration";
import SmilePattern from "@/components/ui/SmilePattern";

const differentials = [
  {
    icon: Cpu,
    title: "Tecnologia de Ponta",
    description:
      "Equipamentos modernos e técnicas avançadas para diagnósticos precisos e tratamentos eficientes.",
  },
  {
    icon: Heart,
    title: "Atendimento Humanizado",
    description:
      "Cuidamos de você com empatia, respeito e atenção individualizada em cada consulta.",
  },
  {
    icon: ClipboardCheck,
    title: "Check-in Digital",
    description:
      "Sua consulta será esclarecedora e seu plano de tratamento detalhado, otimizando seu tempo e melhorando o atendimento.",
  },
  {
    icon: Users,
    title: "Equipe Especializada",
    description:
      "Profissionais altamente qualificados e em constante atualização nas melhores práticas.",
  },
  {
    icon: Award,
    title: "+15 Anos de Experiência",
    description:
      "Mais de uma década transformando sorrisos e cuidando da saúde bucal de milhares de pacientes.",
  },
  {
    icon: Clock,
    title: "Horários Flexíveis",
    description:
      "Agenda adaptável à sua rotina, incluindo atendimento aos sábados pela manhã.",
  },
];

const DifferentialsSection = () => {
  return (
    <section id="diferenciais" className="relative py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-4">
            Por que escolher a <span className="text-accent">Espaço Família</span>?
          </h2>
          <p className="font-body text-foreground/70 mb-6">
            Combinamos excelência técnica com um atendimento acolhedor para
            proporcionar a melhor experiência em cuidados odontológicos.
          </p>
          <SmilePattern variant="divider" color="secondary" count={3} size="sm" opacity={0.25} className="max-w-md mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((item, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-2xl card-hover border border-border/50 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-secondary/30 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                <item.icon className="w-7 h-7 text-secondary icon-hover group-hover:text-accent" />
              </div>
              <h3 className="font-heading text-xl text-primary mb-3">
                {item.title}
              </h3>
              <p className="font-body text-foreground/70 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Wave Decoration */}
      <WaveDecoration variant="bottom" color="primary" className="opacity-10" />
    </section>
  );
};

export default DifferentialsSection;
