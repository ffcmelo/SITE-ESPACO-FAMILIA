const implantTypes = [
  {
    title: "Implante Unitário",
    description:
      "Ideal para substituir um único dente perdido, mantendo a estrutura óssea e preservando os dentes adjacentes.",
    indication: "Perda de um dente",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=400&q=80",
  },
  {
    title: "Implante Múltiplo",
    description:
      "Para pacientes que perderam vários dentes em sequência, utilizando implantes estrategicamente posicionados.",
    indication: "Perda de 2 a 4 dentes",
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400&q=80",
  },
  {
    title: "Prótese Protocolo",
    description:
      "Prótese fixa sobre implantes para reabilitação total de uma arcada, combinando estética e funcionalidade.",
    indication: "Perda total dos dentes",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&q=80",
  },
  {
    title: "All-on-4 / All-on-6",
    description:
      "Técnica avançada que permite reabilitar toda a arcada com apenas 4 ou 6 implantes, muitas vezes com carga imediata.",
    indication: "Reabilitação total",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&q=80",
  },
];

const ImplantTypes = () => {
  return (
    <section id="tipos-implantes" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-4">
            Tipos de <span className="text-accent">Implantes</span>
          </h2>
          <p className="font-body text-foreground/70">
            Cada caso é único. Conheça as opções disponíveis e descubra qual é a
            mais indicada para você.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {implantTypes.map((type, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl overflow-hidden card-hover border border-border/50 group"
            >
              {/* Top border accent */}
              <div className="h-1 bg-secondary" />

              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="md:w-2/5 relative overflow-hidden">
                  <img
                    src={type.image}
                    alt={type.title}
                    className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="md:w-3/5 p-6 md:p-8">
                  <span className="inline-block font-body text-accent text-xs uppercase tracking-wider mb-2">
                    {type.indication}
                  </span>
                  <h3 className="font-heading text-xl text-primary mb-3">
                    {type.title}
                  </h3>
                  <p className="font-body text-foreground/70 text-sm leading-relaxed">
                    {type.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImplantTypes;
