import {
  Cpu,
  Heart,
  ClipboardCheck,
  Users,
  Award,
  Clock,
  ChevronDown,
} from "lucide-react";
import WaveDecoration from "@/components/ui/WaveDecoration";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
    <section id="diferenciais" className="relative py-12 md:py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12">
          <h2 className="font-heading text-2xl md:text-4xl text-primary mb-3 md:mb-4">
            Por que escolher a <span className="text-accent">Espaço Família</span>?
          </h2>
          <p className="font-body text-sm md:text-base text-foreground/70">
            Combinamos excelência técnica com um atendimento acolhedor para
            proporcionar a melhor experiência em cuidados odontológicos.
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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

        {/* Mobile Accordion */}
        <div className="md:hidden">
          <Accordion type="single" collapsible className="space-y-2">
            {differentials.map((item, index) => (
              <AccordionItem
                key={index}
                value={`diff-${index}`}
                className="bg-card rounded-xl border border-border/50 overflow-hidden"
              >
                <AccordionTrigger className="px-4 py-4 min-h-[56px] hover:no-underline [&[data-state=open]>svg]:rotate-180">
                  <div className="flex items-center gap-3 w-full">
                    <div className="w-11 h-11 rounded-lg bg-secondary/30 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-secondary" />
                    </div>
                    <h3 className="font-heading text-sm text-primary text-left flex-1">
                      {item.title}
                    </h3>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <p className="font-body text-foreground/70 text-sm leading-relaxed pl-14">
                    {item.description}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
      
      {/* Wave Decoration */}
      <WaveDecoration variant="bottom" color="primary" className="opacity-10" />
    </section>
  );
};

export default DifferentialsSection;