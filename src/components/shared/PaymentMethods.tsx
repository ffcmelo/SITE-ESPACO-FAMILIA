import { Banknote, Smartphone, CreditCard, FileText, Star } from "lucide-react";
import SmilePattern from "@/components/ui/SmilePattern";

const PaymentMethods = () => {
  const paymentOptions = [
    {
      icon: Banknote,
      title: "Dinheiro",
      description: "Pagamento à vista",
    },
    {
      icon: Smartphone,
      title: "PIX",
      description: "Pagamento instantâneo",
    },
    {
      icon: CreditCard,
      title: "Cartão de Crédito",
      description: "Em até 20x",
    },
  ];

  return (
    <section id="formas-pagamento" className="py-16 md:py-24 bg-secondary/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-8 left-8 opacity-20">
        <SmilePattern variant="single" color="primary" size="lg" />
      </div>
      <div className="absolute bottom-8 right-8 opacity-20">
        <SmilePattern variant="single" color="accent" size="lg" />
      </div>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <SmilePattern variant="divider" color="accent" className="justify-center mb-4" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
            Formas de Pagamento
          </h2>
          <p className="text-foreground/80 text-lg max-w-2xl mx-auto">
            Facilitamos o seu tratamento com diversas opções de pagamento
          </p>
        </div>

        {/* Payment Options Grid */}
        <div className="max-w-4xl mx-auto">
          {/* Regular payment options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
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
                <p className="text-foreground/70">
                  {option.description}
                </p>
              </div>
            ))}
          </div>

          {/* Highlighted Boleto Option */}
          <div className="relative">
            <div className="bg-gradient-to-br from-accent to-accent/80 rounded-3xl p-8 md:p-10 text-center shadow-xl border-2 border-accent-dark/20 relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-4 right-4 opacity-30">
                <SmilePattern variant="sequence" color="primary" size="sm" count={3} />
              </div>
              
              {/* Badge */}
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
      </div>
    </section>
  );
};

export default PaymentMethods;
