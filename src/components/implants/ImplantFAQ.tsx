import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "O procedimento de implante dói?",
    answer:
      "Não. O procedimento é realizado com anestesia local, garantindo total conforto durante a cirurgia. Após o procedimento, pode haver um leve desconforto que é facilmente controlado com medicação prescrita pelo dentista.",
  },
  {
    question: "Quanto tempo dura um implante dentário?",
    answer:
      "Com os cuidados adequados, um implante dentário pode durar a vida toda. A taxa de sucesso é superior a 95% em 10 anos. A manutenção regular e boa higiene bucal são essenciais para a longevidade.",
  },
  {
    question: "Qual é o tempo total do tratamento?",
    answer:
      "O tempo varia de acordo com cada caso. Em média, o tratamento completo leva de 3 a 6 meses, incluindo o período de osseointegração. Em alguns casos, é possível realizar carga imediata.",
  },
  {
    question: "Quem pode fazer implante?",
    answer:
      "A maioria das pessoas pode fazer implantes. É necessária uma avaliação completa para verificar a quantidade e qualidade óssea, além de condições gerais de saúde. Diabéticos controlados e fumantes que queiram parar também podem ser candidatos.",
  },
  {
    question: "Qual é o valor do implante dentário?",
    answer:
      "O valor varia de acordo com o tipo de implante, quantidade de dentes a serem substituídos e complexidade do caso. Oferecemos avaliação gratuita e diferentes formas de pagamento para facilitar o acesso ao tratamento.",
  },
  {
    question: "Existe rejeição do implante?",
    answer:
      "O titânio utilizado nos implantes é um material biocompatível, ou seja, o corpo não o reconhece como estranho. A 'rejeição' é muito rara (menos de 2%) e geralmente está relacionada a outros fatores como infecção ou sobrecarga.",
  },
  {
    question: "Posso fazer implante mesmo sem osso suficiente?",
    answer:
      "Sim! Existem técnicas como enxerto ósseo e levantamento de seio maxilar que permitem reconstruir o osso antes ou durante a colocação do implante. Cada caso é avaliado individualmente.",
  },
];

const ImplantFAQ = () => {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-4">
            Perguntas <span className="text-accent">Frequentes</span>
          </h2>
          <p className="font-body text-foreground/70">
            Tire suas dúvidas sobre implantes dentários.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-2xl border border-border/50 px-6 overflow-hidden"
              >
                <AccordionTrigger className="font-heading text-primary text-left hover:no-underline py-6 [&[data-state=open]>svg]:text-accent">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-body text-foreground/70 pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default ImplantFAQ;
