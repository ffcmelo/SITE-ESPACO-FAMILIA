import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logoBlack from "@/assets/logo-header-black.png";
import logoColor from "@/assets/logo-header-color.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToElement = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.includes('#')) {
      const [path, hash] = href.split('#');
      const targetId = hash;
      const isHomePage = location.pathname === '/' || location.pathname === '';
      const targetIsHome = path === '/' || path === '';

      if (isHomePage && targetIsHome) {
        e.preventDefault();
        scrollToElement(targetId);
      } else if (!isHomePage && targetIsHome) {
        e.preventDefault();
        navigate('/');
        setTimeout(() => scrollToElement(targetId), 100);
      }
    }
    setIsMenuOpen(false);
  };

  const navLinks = [
    { href: "/", label: "Início" },
    { href: "/#diferenciais", label: "Diferenciais" },
    { href: "/#planos", label: "Nossos Planos" },
    { href: "/#equipe", label: "Equipe" },
    { href: "/implantes", label: "Implantes" },
    { href: "/#formas-pagamento", label: "Forma de Pagamento" },
    { href: "/#contato", label: "Contato" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <div className={cn(
              "transition-all duration-300 rounded-lg px-2 py-1.5 md:px-3 md:py-2",
              isScrolled ? "bg-transparent" : "bg-background/90 backdrop-blur-sm"
            )}>
              <img
                src={isScrolled ? logoColor : logoBlack}
                alt="Espaço Família"
                className="h-10 md:h-14 w-auto"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={cn(
                  "font-body text-sm font-medium transition-colors hover:text-accent",
                  isScrolled ? "text-foreground" : "text-primary-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Navegação Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://www.instagram.com/clinicaespacofamilia/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-accent transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 text-primary" />
            </a>
            <Button variant="default" asChild>
              <a href="#contato" onClick={(e) => handleNavClick(e, "/#contato")}>
                Agendar Consulta
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-3 min-h-[48px] min-w-[48px] flex items-center justify-center"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isMenuOpen ? (
              <X className={cn("w-6 h-6", isScrolled ? "text-foreground" : "text-primary-foreground")} />
            ) : (
              <Menu className={cn("w-6 h-6", isScrolled ? "text-foreground" : "text-primary-foreground")} />
            )}
          </button>
        </div>

        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="lg:hidden bg-background rounded-lg shadow-xl mb-4 p-4 animate-fade-in">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="font-body text-foreground hover:text-accent hover:bg-muted transition-colors py-3 px-3 rounded-lg min-h-[48px] flex items-center"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-2">
                <a
                  href="https://www.instagram.com/clinicaespacofamilia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 rounded-lg bg-secondary/20 flex items-center justify-center hover:bg-secondary/30 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 text-primary" />
                  <span className="ml-2 font-body text-primary font-medium">Instagram</span>
                </a>
              </div>
              <Button variant="default" className="mt-2" asChild>
                <a href="#contato" onClick={(e) => handleNavClick(e, "/#contato")}>
                  Agendar Consulta
                </a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
