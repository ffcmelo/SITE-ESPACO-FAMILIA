import { Instagram, Linkedin } from "lucide-react";
import WaveDecoration from "@/components/ui/WaveDecoration";
import SmilePattern from "@/components/ui/SmilePattern";
const team = [
  {
    name: "Dr. Ricardo Santos",
    specialty: "Implantodontia e Cirurgia",
    cro: "CRO-RJ 12345",
    bio: "Especialista com mais de 15 anos de experiência em implantes e cirurgias complexas.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
    instagram: "#",
    linkedin: "#",
  },
  {
    name: "Dra. Mariana Costa",
    specialty: "Ortodontia",
    cro: "CRO-RJ 23456",
    bio: "Referência em ortodontia estética, especializada em alinhadores invisíveis.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80",
    instagram: "#",
    linkedin: "#",
  },
  {
    name: "Dr. Felipe Oliveira",
    specialty: "Endodontia",
    cro: "CRO-RJ 34567",
    bio: "Expert em tratamentos de canal com tecnologia microscópica de alta precisão.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80",
    instagram: "#",
    linkedin: "#",
  },
  {
    name: "Dra. Ana Paula Lima",
    specialty: "Odontopediatria",
    cro: "CRO-RJ 45678",
    bio: "Dedicada ao cuidado bucal infantil com técnicas lúdicas e acolhedoras.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
    instagram: "#",
    linkedin: "#",
  },
];

const TeamSection = () => {
  return (
    <section id="equipe" className="relative py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <SmilePattern variant="sequence" color="secondary" count={5} size="sm" opacity={0.25} className="justify-center mb-6" />
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-4">
            Conheça Nossos <span className="text-accent">Especialistas</span>
          </h2>
          <p className="font-body text-foreground/70">
            Uma equipe de profissionais altamente qualificados, comprometidos
            com sua saúde e bem-estar.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl overflow-hidden card-hover border border-border/50 group"
            >
              {/* Top border accent */}
              <div className="h-1 bg-secondary" />

              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay with social links */}
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href={member.instagram}
                    className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center hover:bg-secondary transition-colors"
                    aria-label={`Instagram de ${member.name}`}
                  >
                    <Instagram className="w-5 h-5 text-primary-foreground" />
                  </a>
                  <a
                    href={member.linkedin}
                    className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center hover:bg-secondary transition-colors"
                    aria-label={`LinkedIn de ${member.name}`}
                  >
                    <Linkedin className="w-5 h-5 text-primary-foreground" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-lg text-primary">
                  {member.name}
                </h3>
                <p className="font-body text-accent text-sm mt-1">
                  {member.specialty}
                </p>
                <p className="font-body text-foreground/50 text-xs mt-1">
                  {member.cro}
                </p>
                <p className="font-body text-foreground/70 text-sm mt-3 leading-relaxed">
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
