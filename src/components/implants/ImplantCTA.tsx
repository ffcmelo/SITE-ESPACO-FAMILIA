import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Send, Phone, MessageCircle } from "lucide-react";
import SmilePattern from "@/components/ui/SmilePattern";

const ImplantCTA = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Solicitação enviada!",
      description: "Em breve entraremos em contato para agendar sua avaliação.",
    });

    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contato-implantes"
      className="py-20 lg:py-32 bg-primary relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      
      {/* Smile Pattern decoration */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 hidden lg:block">
        <SmilePattern variant="sequence" color="secondary" count={5} size="md" opacity={0.7} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl text-primary-foreground mb-4">
                Agende Sua <span className="text-secondary">Avaliação</span>{" "}
                para Implantes
              </h2>
              <p className="font-body text-primary-foreground/80 text-lg">
                Dê o primeiro passo para recuperar seu sorriso. Nossa avaliação
                inicial é gratuita e sem compromisso.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                variant="whatsapp"
                size="lg"
                className="flex items-center gap-2"
                asChild
              >
                <a
                  href="https://wa.me/5521999999999?text=Olá! Gostaria de agendar uma avaliação para implantes."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 flex items-center gap-2"
                asChild
              >
                <a href="tel:+5521999999999">
                  <Phone className="w-5 h-5" />
                  (21) 99999-9999
                </a>
              </Button>
            </div>

            <div className="pt-4 border-t border-primary-foreground/20">
              <p className="font-body text-primary-foreground/60 text-sm">
                ✓ Avaliação gratuita • ✓ Parcelamento em até 12x • ✓ Atendimento
                humanizado
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-primary-foreground rounded-3xl p-8 md:p-10 shadow-2xl">
            <h3 className="font-heading text-2xl text-primary mb-6 text-center">
              Solicite sua Avaliação
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="implant-name"
                  className="font-heading text-sm text-primary block mb-2"
                >
                  Nome completo
                </label>
                <Input
                  id="implant-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Seu nome"
                  required
                  className="h-12"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="implant-email"
                    className="font-heading text-sm text-primary block mb-2"
                  >
                    E-mail
                  </label>
                  <Input
                    id="implant-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    required
                    className="h-12"
                  />
                </div>
                <div>
                  <label
                    htmlFor="implant-phone"
                    className="font-heading text-sm text-primary block mb-2"
                  >
                    Telefone
                  </label>
                  <Input
                    id="implant-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(21) 99999-9999"
                    required
                    className="h-12"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="implant-message"
                  className="font-heading text-sm text-primary block mb-2"
                >
                  Conte-nos seu caso (opcional)
                </label>
                <Textarea
                  id="implant-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Descreva brevemente sua necessidade..."
                  rows={3}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Enviando..."
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Solicitar Avaliação Gratuita
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImplantCTA;
