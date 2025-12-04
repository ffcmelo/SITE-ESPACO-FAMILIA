import { cn } from "@/lib/utils";

/**
 * ===================================================================
 * ELEMENTO EXCLUSIVO DA MARCA - CLÍNICA ESPAÇO FAMÍLIA
 * ===================================================================
 * 
 * Este componente renderiza o sorriso oficial da marca.
 * NÃO É PERMITIDO MODIFICAR A FORMA DO SORRISO.
 * NÃO É PERMITIDO USAR OUTRO MODELO DE SORRISO.
 * 
 * Referência visual: user-uploads://Imagem_PNG_17.png
 * 
 * O sorriso possui:
 * - Serifa vertical à esquerda (linha descendo)
 * - Curva U suave e simétrica
 * - Terminação natural à direita
 * 
 * ===================================================================
 */

interface SmilePatternProps {
  variant?: "single" | "sequence" | "scattered" | "divider";
  color?: "primary" | "secondary" | "accent" | "muted";
  count?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  opacity?: number;
}

const SmilePattern = ({
  variant = "single",
  color = "secondary",
  count = 5,
  size = "md",
  className,
  opacity = 1,
}: SmilePatternProps) => {
  const colorMap = {
    primary: "text-primary",
    secondary: "text-secondary",
    accent: "text-accent",
    muted: "text-muted-foreground",
  };

  const sizeMap = {
    sm: { width: 32, height: 18, strokeWidth: 2.5 },
    md: { width: 56, height: 32, strokeWidth: 3.5 },
    lg: { width: 80, height: 46, strokeWidth: 4.5 },
  };

  const { width, height, strokeWidth } = sizeMap[size];

  /**
   * SVG do sorriso oficial - FORMA EXATA da marca
   * Path baseado na imagem de referência:
   * - Começa com serifa vertical à esquerda
   * - Desce em curva U suave
   * - Sobe e termina à direita
   */
  const SmileArc = ({ className: arcClassName }: { className?: string }) => (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 58"
      fill="none"
      className={cn(colorMap[color], arcClassName)}
      style={{ opacity }}
    >
      {/* 
        FORMA OFICIAL DO SORRISO - NÃO MODIFICAR
        M 8 2: Início no topo esquerdo
        L 8 14: Serifa vertical descendo
        Q 8 48 50 52: Curva para baixo até o centro
        Q 92 48 92 14: Curva subindo até a direita
      */}
      <path
        d="M 8 2 L 8 14 Q 8 48 50 52 Q 92 48 92 14"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );

  if (variant === "single") {
    return (
      <div className={cn("inline-flex items-center justify-center", className)}>
        <SmileArc />
      </div>
    );
  }

  if (variant === "sequence") {
    return (
      <div className={cn("flex items-center justify-center gap-3 md:gap-5", className)}>
        {[...Array(count)].map((_, i) => (
          <SmileArc key={i} />
        ))}
      </div>
    );
  }

  if (variant === "divider") {
    return (
      <div className={cn("flex items-center justify-center gap-6", className)}>
        <div className="flex-1 h-px bg-border/40" />
        <div className="flex items-center gap-3">
          {[...Array(Math.min(count, 3))].map((_, i) => (
            <SmileArc key={i} />
          ))}
        </div>
        <div className="flex-1 h-px bg-border/40" />
      </div>
    );
  }

  if (variant === "scattered") {
    // Posições harmônicas - distribuição equilibrada
    const positions = [
      { top: "8%", left: "4%", rotate: "-12deg" },
      { top: "15%", right: "6%", rotate: "8deg" },
      { top: "45%", left: "2%", rotate: "5deg" },
      { top: "55%", right: "4%", rotate: "-8deg" },
      { top: "78%", left: "6%", rotate: "12deg" },
      { top: "88%", right: "8%", rotate: "-5deg" },
    ];

    return (
      <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
        {positions.slice(0, count).map((pos, i) => (
          <div
            key={i}
            className="absolute transition-opacity duration-500"
            style={{
              top: pos.top,
              left: pos.left,
              right: pos.right,
              transform: `rotate(${pos.rotate})`,
            }}
          >
            <SmileArc />
          </div>
        ))}
      </div>
    );
  }

  return null;
};

export default SmilePattern;
