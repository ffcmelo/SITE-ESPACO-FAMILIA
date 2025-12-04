import { Button } from "@/components/ui/button";
import { Clock, FileText, Target, Smartphone } from "lucide-react";
import WaveDecoration from "@/components/ui/WaveDecoration";
import SmilePattern from "@/components/ui/SmilePattern";
const benefits = [{
  icon: Clock,
  title: "Economia de Tempo",
  description: "Plano de tratamento mais adequado para você"
}, {
  icon: FileText,
  title: "Histórico Completo",
  description: "Informações organizadas e sempre acessíveis"
}, {
  icon: Target,
  title: "Avaliação Precisa",
  description: "Diagnóstico mais personalizado desde o início"
}, {
  icon: Smartphone,
  title: "100% Digital",
  description: "Questionários intuitivos no seu celular"
}];
const CheckInSection = () => {
  return <section className="relative py-20 lg:py-32 bg-muted/30 overflow-hidden">
      {/* Scattered Smile Pattern - SUBTLE background */}
      <SmilePattern variant="scattered" color="muted" count={4} size="sm" opacity={0.08} />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <span className="font-body text-accent font-medium text-sm uppercase tracking-wider">
                Inovação
              </span>
              <h2 className="font-heading text-3xl md:text-4xl text-primary mt-2">
                Check-in Digital: Sua Avaliação Começa{" "}
                <span className="text-accent">​ Com Diagnóstico Preciso</span>
              </h2>
            </div>

            <p className="font-body text-foreground/70 leading-relaxed text-lg">
              Na Espaço Família, valorizamos seu tempo. Com nosso sistema de check-in digital, você identificará junto ao dentista seu problema e entenderá o tratamento                  
            </p>

            <p className="font-body text-foreground/70 leading-relaxed">
              Isso permite que nossa equipe analise em conjunto as opções de tratamento a serem seguidos, permitindo a você um atendimento ainda mais personalizado e eficiente. 
            </p>

            <div className="grid grid-cols-2 gap-6">
              {benefits.map((benefit, index) => <div key={index} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/30 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-heading text-sm text-primary">
                      {benefit.title}
                    </h4>
                    <p className="font-body text-xs text-foreground/60 mt-0.5">
                      {benefit.description}
                    </p>
                  </div>
                </div>)}
            </div>

            <Button variant="secondary" size="lg" asChild>
              <a href="#contato">Saiba Mais</a>
            </Button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80" alt="Check-in digital em tablet" className="w-full h-auto object-cover" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
      
      {/* Wave Decoration */}
      <WaveDecoration variant="bottom" color="background" />
    </section>;
};
export default CheckInSection;