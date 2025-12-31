import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "5521987302222";
  const message = encodeURIComponent(
    "Olá! Gostaria de agendar uma consulta."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[9999] group"
      aria-label="Contato via WhatsApp"
    >
      {/* Tooltip */}
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-foreground text-background px-4 py-2 rounded-lg font-body text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Fale conosco no WhatsApp
      </span>

      {/* Button */}
      <div className="w-[55px] h-[55px] md:w-[60px] md:h-[60px] bg-secondary rounded-full flex items-center justify-center shadow-xl whatsapp-pulse hover:bg-accent hover:scale-110 transition-transform duration-300">
        <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-primary fill-primary" />
      </div>
    </a>
  );
};

export default WhatsAppButton;
