import { CheckCircle2 } from "lucide-react";
import SmilePattern from "@/components/ui/SmilePattern";

const benefits = [
  "Aparência natural e estética perfeita",
  "Durabilidade de longa vida",
  "Preservação do osso maxilar",
  "Não afeta dentes vizinhos",
  "Mastigação e fala restauradas",
  "Fácil higienização",
];

const WhatAreImplants = () => {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80"
                alt="Implante dentário"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />

            {/* Info card */}
            <div className="absolute -bottom-8 -right-8 bg-card p-6 rounded-2xl shadow-xl border border-border/50 max-w-xs hidden md:block">
              <p className="font-heading text-4xl text-primary">98%</p>
              <p className="font-body text-foreground/70 text-sm">
                Taxa de sucesso em nossos procedimentos
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <span className="font-body text-accent font-medium text-sm uppercase tracking-wider">
                Entenda o Procedimento
              </span>
              <h2 className="font-heading text-3xl md:text-4xl text-primary mt-2 mb-4">
                O Que São <span className="text-accent">Implantes Dentários</span>?
              </h2>
              <SmilePattern variant="divider" color="secondary" count={3} size="sm" opacity={0.25} className="max-w-xs" />
            </div>

            <p className="font-body text-foreground/70 leading-relaxed text-lg">
              Os implantes dentários são estruturas de titânio biocompatível que
              substituem a raiz do dente natural. Eles são fixados no osso
              maxilar ou mandibular, servindo como base sólida para próteses
              dentárias.
            </p>

            <p className="font-body text-foreground/70 leading-relaxed">
              Através de um processo chamado osseointegração, o implante se
              funde naturalmente ao osso, criando uma base extremamente estável
              e duradoura para o novo dente.
            </p>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="font-body text-foreground/80 text-sm">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatAreImplants;
