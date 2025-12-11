import WaveDecoration from "@/components/ui/WaveDecoration";
import SmileDecoration from "@/components/ui/SmileDecoration";
import ceoPhoto from "@/assets/ceo-photo.jpg";
import drRicardoPhoto from "@/assets/dr-ricardo-photo.jpg";
import drRobertoPhoto from "@/assets/dr-roberto-photo.jpg";

const team = [
  {
    name: "Dra. Fabiane Melo",
    specialty: "Diretora e Administradora",
    cro: "CRO-RJ41529",
    bio: "Mais de 12 anos de experiência em liderança e gestão na área odontológica.",
    image: ceoPhoto,
    imagePosition: "center 50%",
  },
  {
    name: "Dra. Dayana Moraes",
    specialty: "Endodontista e avaliadora",
    cro: "CRO-RJ 42994",
    bio: "Especialista com mais de 10 anos de experiência em avaliações complexas e endodontia",
    image: drRicardoPhoto,
    imagePosition: "center 30%",
  },
  {
    name: "Dr. Roberto Hirsch",
    specialty: "Implantodontista",
    cro: "CRO-RJ 34567",
    bio: "Profissional com título de doutor em odontologia formado pelo IME, realizando com máxima excelência os implantes unitários e os protocolos.",
    image: drRobertoPhoto,
    imagePosition: "center 20%",
  },
  {
    name: "Dra. Ana Paula Lima",
    specialty: "Odontopediatria",
    cro: "CRO-RJ 45678",
    bio: "Dedicada ao cuidado bucal infantil com técnicas lúdicas e acolhedoras.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
    imagePosition: "center 30%",
  },
];

const TeamSection = () => {
  return (
    <section id="equipe" className="relative py-20 lg:py-32 bg-background overflow-hidden">
      {/* Decorações do Sorriso */}
      <SmileDecoration
        className="absolute top-10 left-[15%] md:left-[25%] opacity-10 -rotate-12 z-0 grayscale"
        size={180}
      />
      <SmileDecoration
        className="absolute bottom-20 -left-10 md:left-10 opacity-10 rotate-45 z-0 grayscale"
        size={250}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-4">
            Conheça Nossos <span className="text-accent">Especialistas</span>
          </h2>
          <p className="font-body text-foreground/70">
            Uma equipe de profissionais altamente qualificados, comprometidos
            com sua saúde e bem-estar.
          </p>
        </div>

        {/* Team Grid - 2 columns on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl overflow-hidden card-hover border border-border/50 group"
            >
              {/* Top border accent */}
              <div className="h-1 bg-secondary" />

              {/* Image - shorter on mobile */}
              <div className="relative h-40 md:h-64 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: member.imagePosition }}
                />
              </div>

              {/* Content - compact on mobile */}
              <div className="p-3 md:p-6">
                <h3 className="font-heading text-sm md:text-lg text-primary leading-tight">
                  {member.name}
                </h3>
                <p className="font-body text-accent text-xs md:text-sm mt-1">
                  {member.specialty}
                </p>
                <p className="font-body text-foreground/50 text-[10px] md:text-xs mt-1">
                  {member.cro}
                </p>
                <p className="hidden md:block font-body text-foreground/70 text-sm mt-3 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Wave Decoration */}
      <WaveDecoration variant="bottom" color="secondary" className="opacity-30" />
    </section>
  );
};

export default TeamSection;