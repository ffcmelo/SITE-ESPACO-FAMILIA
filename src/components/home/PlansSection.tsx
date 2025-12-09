import { Baby, User, Users, Star, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import WaveDecoration from "@/components/ui/WaveDecoration";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const plans = [
  {
    name: "Junior F300",
    target: "Para crianças",
    description: "Cuidado especializado para a saúde bucal dos pequenos desde cedo",
    price: "55,00",
    icon: Baby,
    color: "bg-accent",
    popular: false,
  },
  {
    name: "Essencial",
    target: "Para adultos",
    description: "Cobertura completa para manter seu sorriso sempre saudável",
    price: "78,00",
    icon: User,
    color: "bg-primary",
    popular: true,
  },
  {
    name: "Essencial F900",
    target: "Plano Família",
    description: "Ideal para famílias com mais de 3 pessoas. Economia e cuidado para todos!",
    price: "58,30",
    priceNote: "por pessoa",
    icon: Users,
    color: "bg-secondary",
    popular: false,
  },
];

const PlansSection = () => {
  return (
    <section id="planos" className="py-12 md:py-20 bg-primary relative overflow-hidden">
      <WaveDecoration variant="top" color="background" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <span className="inline-block bg-accent/20 text-accent-foreground px-4 py-2 rounded-full text-sm font-body font-semibold mb-3 md:mb-4">
            Plano Odontológico Próprio
          </span>
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary-foreground mb-3 md:mb-4">
            Nossos Planos
          </h2>
          <p className="font-body text-primary-foreground/80 max-w-2xl mx-auto text-base md:text-lg">
            Cuide da saúde bucal de toda a família com nossos planos exclusivos. 
            Atendimento de qualidade com preços acessíveis.
          </p>
        </div>

        {/* Desktop Plans Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative bg-card rounded-2xl p-8 shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                plan.popular ? "ring-4 ring-accent md:scale-105" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-body font-semibold flex items-center gap-1 shadow-lg">
                    <Star className="w-4 h-4 fill-current" />
                    Mais Popular
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className={`w-16 h-16 ${plan.color} rounded-2xl flex items-center justify-center mb-6 mx-auto`}>
                <plan.icon className="w-8 h-8 text-primary-foreground" />
              </div>

              {/* Plan Info */}
              <div className="text-center">
                <h3 className="font-heading text-xl font-bold text-card-foreground mb-2">
                  {plan.name}
                </h3>
                <span className="inline-block bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs font-body mb-4">
                  {plan.target}
                </span>
                <p className="font-body text-muted-foreground text-sm mb-6 min-h-[60px]">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <span className="font-body text-sm text-muted-foreground">A partir de</span>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="font-body text-lg text-card-foreground">R$</span>
                    <span className="font-heading text-4xl font-bold text-primary">
                      {plan.price}
                    </span>
                    <span className="font-body text-sm text-muted-foreground">
                      /{plan.priceNote || "mês"}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <Button 
                  variant={plan.popular ? "default" : "outline"} 
                  className="w-full"
                  asChild
                >
                  <a 
                    href="https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre o plano " 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Quero Contratar
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Plans Accordion */}
        <div className="md:hidden max-w-lg mx-auto">
          <Accordion type="single" collapsible className="space-y-2">
            {plans.map((plan, index) => (
              <AccordionItem
                key={plan.name}
                value={`plan-${index}`}
                className={`bg-card rounded-2xl border-0 overflow-hidden shadow-lg ${
                  plan.popular ? "ring-2 ring-accent" : ""
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="bg-accent text-accent-foreground text-xs font-body font-semibold py-1 text-center flex items-center justify-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    Mais Popular
                  </div>
                )}
                
                <AccordionTrigger className="px-4 py-4 min-h-[64px] hover:no-underline [&[data-state=open]>svg]:rotate-180">
                  <div className="flex items-center gap-3 w-full">
                    <div className={`w-12 h-12 ${plan.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <plan.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="font-heading text-base font-bold text-card-foreground">
                        {plan.name}
                      </h3>
                      <p className="font-body text-sm text-primary">
                        A partir de R$ {plan.price}
                        {plan.priceNote && <span className="text-muted-foreground">/{plan.priceNote}</span>}
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>
                
                <AccordionContent className="px-4 pb-4">
                  <div className="pt-2 border-t border-border/50">
                    <span className="inline-block bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs font-body mb-3">
                      {plan.target}
                    </span>
                    <p className="font-body text-muted-foreground text-sm mb-4">
                      {plan.description}
                    </p>
                    <Button 
                      variant={plan.popular ? "default" : "outline"} 
                      className="w-full"
                      size="lg"
                      asChild
                    >
                      <a 
                        href="https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre o plano " 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        Quero Contratar
                      </a>
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Footer Note */}
        <p className="text-center font-body text-primary-foreground/70 text-sm mt-12">
          * Valores sujeitos a análise. Entre em contato para mais informações.
        </p>
      </div>

      <WaveDecoration variant="bottom" color="background" />
    </section>
  );
};

export default PlansSection;