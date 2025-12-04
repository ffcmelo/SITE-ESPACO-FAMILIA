import { cn } from "@/lib/utils";

interface WaveDecorationProps {
  variant?: "top" | "bottom";
  color?: "primary" | "secondary" | "background";
  className?: string;
}

const WaveDecoration = ({ 
  variant = "bottom", 
  color = "primary",
  className 
}: WaveDecorationProps) => {
  const colorMap = {
    primary: "fill-primary",
    secondary: "fill-secondary",
    background: "fill-background",
  };

  return (
    <div 
      className={cn(
        "absolute left-0 right-0 w-full overflow-hidden pointer-events-none",
        variant === "top" ? "top-0 rotate-180" : "bottom-0",
        className
      )}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={cn("w-full h-16 md:h-24", colorMap[color])}
      >
        <path d="M0,64 C240,120 480,0 720,64 C960,128 1200,0 1440,64 L1440,120 L0,120 Z" />
      </svg>
    </div>
  );
};

export default WaveDecoration;
