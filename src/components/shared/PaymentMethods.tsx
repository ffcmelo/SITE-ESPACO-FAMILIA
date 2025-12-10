import { Banknote, Smartphone, CreditCard, FileText, Star, ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const PaymentMethods = () => {
  const paymentOptions = [
    {
      icon: Banknote,
      title: "Dinheiro",
      description: "Pagamento à vista com desconto especial"
    },
    {
      icon: Smartphone,
      title: "PIX",
      description: "Pagamento instantâneo com desconto"
    },
    {
      icon: CreditCard,
      title: "Cartão de Crédito",
      description: "Parcele em até 20x no cartão"
    }
  ];

  return (
    <section id="formas-pagamento" className="py-12 md:py-24 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary mb-3 md:mb-4">
            Formas de Pagamento
          </h2>
          <p className="text-foreground/80 text-base md:text-lg max-w-2xl mx-auto">
            Facilitamos o seu tratamento com diversas opções de pagamento
          </p>
        </div>

        {/* Desktop Layout */}
        <div className="max-w-4xl mx-auto hidden md:block">
          {/* Regular payment options */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            {paymentOptions.map((option, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-border/50"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <option.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-bold text-primary mb-2">
                  {option.title}
                </h3>
                <p className="text-foreground/70">{option.description}</p>
              </div>
            ))}
          </div>

          {/* Highlighted Boleto Option - Desktop */}
          <div className="relative">
            <div className="bg-gradient-to-br from-accent to-accent/80 rounded-3xl p-8 md:p-10 text-center shadow-xl border-2 border-accent-dark/20 relative overflow-hidden">
              <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold mb-6">
                <Star className="w-4 h-4 fill-current" />
                Mais Escolhido
              </div>

              <div className="w-20 h-20 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-10 h-10 text-primary" />
              </div>

              <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-3">
                Boleto Bancário
              </h3>

              <p className="text-primary/90 text-lg mb-4 font-medium">
                Parcele sem cartão de crédito
              </p>

              <div className="inline-block bg-white/40 backdrop-blur-sm rounded-xl px-6 py-3">
                <span className="text-primary font-bold text-xl md:text-2xl">
                  Em até 20x fixas
                </span>
              </div>

              <p className="text-primary/70 text-sm mt-4">
                Aprovação rápida e sem burocracia
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Layout - Accordion */}
        <div className="md:hidden">
          <Accordion type="single" collapsible className="space-y-3">
            {/* Boleto - Highlighted First on Mobile */}
            <AccordionItem 
              value="boleto" 
              className="bg-gradient-to-br from-accent to-accent/80 rounded-2xl border-2 border-accent-dark/20 shadow-lg overflow-hidden"
            >
              <AccordionTrigger className="px-4 py-4 hover:no-underline min-h-[64px] [&[data-state=open]>div>.chevron]:rotate-180">
                <div className="flex items-center gap-4 w-full">
                  <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-heading font-bold text-primary text-lg">Boleto Bancário</span>
                      <span className="bg-primary text-primary-foreground px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current" />
                        Mais Escolhido
                      </span>
                    </div>
                    <span className="text-primary/80 text-sm">Em até 20x fixas</span>
                  </div>
                  <ChevronDown className="chevron w-5 h-5 text-primary transition-transform duration-200 flex-shrink-0" />
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="bg-white/30 rounded-xl p-4 mt-2">
                  <p className="text-primary/90 font-medium mb-2">Parcele sem cartão de crédito</p>
                  <p className="text-primary/70 text-sm">Aprovação rápida e sem burocracia. Ideal para quem quer parcelar o tratamento com parcelas fixas.</p>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Other Payment Options */}
            {paymentOptions.map((option, index) => (
              <AccordionItem 
                key={index} 
                value={`payment-${index}`}
                className="bg-card rounded-2xl border border-border/50 shadow-md overflow-hidden"
              >
                <AccordionTrigger className="px-4 py-4 hover:no-underline min-h-[56px] [&[data-state=open]>div>.chevron]:rotate-180">
                  <div className="flex items-center gap-4 w-full">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <option.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 text-left">
                      <span className="font-heading font-bold text-primary text-lg">{option.title}</span>
                    </div>
                    <ChevronDown className="chevron w-5 h-5 text-primary/60 transition-transform duration-200 flex-shrink-0" />
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <div className="bg-secondary/50 rounded-xl p-4 mt-2">
                    <p className="text-foreground/80">{option.description}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default PaymentMethods;
