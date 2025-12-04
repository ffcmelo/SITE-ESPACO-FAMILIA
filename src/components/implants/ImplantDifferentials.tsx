import { Cpu, Shield, Award, CheckCircle } from "lucide-react";
import SmilePattern from "@/components/ui/SmilePattern";

const differentials = [
  {
    icon: Cpu,
    title: "Tecnologia de Ponta",
    description:
      "Tomografia 3D, cirurgia guiada e planejamento digital para máxima precisão.",
    features: ["Tomografia computadorizada", "Cirurgia guiada por computador", "Próteses CAD/CAM"],
  },
  {
    icon: Award,
    title: "Equipe Especializada",
    description:
      "Implantodontistas com anos de experiência e formação internacional.",
    features: ["+ de 15 anos de experiência", "Atualização constante", "Casos complexos"],
  },
  {
    icon: CheckCircle,
    title: "Taxa de Sucesso",
    description:
      "98% de sucesso em nossos procedimentos, seguindo protocolos rigorosos.",
    features: ["Materiais premium", "Protocolos atualizados", "Acompanhamento completo"],
  },
  {
    icon: Shield,
    title: "Garantia e Segurança",
    description:
      "Garantia estendida em todos os procedimentos e materiais utilizados.",
    features: ["Garantia dos implantes", "Seguro de procedimento", "Suporte contínuo"],
  },
];

const ImplantDifferentials = () => {
  return (
    <section className="relative py-20 lg:py-32 bg-muted/30 overflow-hidden">
      {/* Scattered Smile Pattern - SUBTLE background */}
      <SmilePattern variant="scattered" color="muted" count={4} size="sm" opacity={0.08} />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-4">
            Por Que Fazer Seu Implante{" "}
            <span className="text-accent">Conosco</span>?
          </h2>
          <p className="font-body text-foreground/70">
            Combinamos expertise, tecnologia e cuidado para entregar os melhores
            resultados.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {differentials.map((item, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-2xl card-hover border border-border/50 group"
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-xl bg-secondary/30 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-300">
                  <item.icon className="w-7 h-7 text-secondary group-hover:text-accent transition-colors" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-xl text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-foreground/70 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <ul className="space-y-2">
                    {item.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center gap-2 font-body text-foreground/60 text-sm"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImplantDifferentials;
