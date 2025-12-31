import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contato" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl text-primary mb-4">
              Agende Sua <span className="text-accent">Consulta</span>
            </h2>
            <p className="font-body text-foreground/70 text-lg">
              Entre em contato conosco pelo WhatsApp e dê o primeiro passo para um sorriso
              mais saudável e bonito.
            </p>
          </div>

          <Button
            size="lg"
            className="h-14 px-8 text-lg gap-2 bg-secondary hover:bg-secondary/90 text-primary"
            onClick={() => window.open("https://wa.me/5521987302222?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta.", "_blank")}
          >
            <Send className="w-5 h-5" />
            Agendar pelo WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;