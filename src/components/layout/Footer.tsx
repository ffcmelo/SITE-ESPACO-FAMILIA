import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import logoVertical from "@/assets/logo-vertical.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="bg-background rounded-lg p-3 inline-block">
              <img 
                src={logoVertical} 
                alt="Clínica Espaço Família" 
                className="h-20 w-auto"
              />
            </div>
            <p className="font-body text-primary-foreground/80 text-sm leading-relaxed">
              Cuidando do sorriso da sua família com carinho, dedicação e tecnologia de ponta.
            </p>
            <div className="flex gap-4 pt-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg">Links Rápidos</h4>
            <nav className="flex flex-col gap-3">
              <Link
                to="/"
                className="font-body text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
              >
                Início
              </Link>
              <Link
                to="/#diferenciais"
                className="font-body text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
              >
                Diferenciais
              </Link>
              <Link
                to="/#equipe"
                className="font-body text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
              >
                Nossa Equipe
              </Link>
              <Link
                to="/implantes"
                className="font-body text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
              >
                Implantes
              </Link>
              <Link
                to="/#depoimentos"
                className="font-body text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
              >
                Depoimentos
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <p className="font-body text-sm text-primary-foreground/80">
                  Rua Agostinho Coelho, 99a - Sala 604
                  <br />
                  Campo Grande - Rio de Janeiro/RJ
                  <br />
                  CEP: 23050-290
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <a
                  href="tel:+552198730222"
                  className="font-body text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  (21) 98730-2222 | (21) 2415-3681
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <a
                  href="mailto:contato@espacofamilia.com.br"
                  className="font-body text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  contato@espacofamilia.com.br
                </a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg">Horário de Funcionamento</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div className="font-body text-sm text-primary-foreground/80">
                  <p>Segunda a Sexta</p>
                  <p className="text-secondary">08:00 - 19:00</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div className="font-body text-sm text-primary-foreground/80">
                  <p>Sábado</p>
                  <p className="text-secondary">08:00 - 14:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 rounded-xl overflow-hidden h-64">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.8!2d-43.5614!3d-22.9023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9be1f0e8f8f8f8f%3A0x8f8f8f8f8f8f8f8f!2sRua%20Agostinho%20Coelho%2C%2099%20-%20Campo%20Grande%2C%20Rio%20de%20Janeiro%20-%20RJ%2C%2023050-290!5e0!3m2!1spt-BR!2sbr!4v1701700000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização da Clínica Espaço Família"
          ></iframe>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="font-body text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Clínica Espaço Família. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
