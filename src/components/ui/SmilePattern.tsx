import { cn } from "@/lib/utils";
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
  opacity = 1
}: SmilePatternProps) => {
  const colorMap = {
    primary: "stroke-primary",
    secondary: "stroke-secondary",
    accent: "stroke-accent",
    muted: "stroke-muted-foreground"
  };
  const sizeMap = {
    sm: {
      width: 28,
      height: 10,
      strokeWidth: 2
    },
    md: {
      width: 48,
      height: 16,
      strokeWidth: 3
    },
    lg: {
      width: 72,
      height: 24,
      strokeWidth: 4
    }
  };
  const {
    width,
    height,
    strokeWidth
  } = sizeMap[size];

  // Single smile arc SVG - matches EXACTLY the Espaço Família logo smile
  // This is the ONLY permitted smile pattern - do not modify this shape
  const SmileArc = ({
    className: arcClassName
  }: {
    className?: string;
  }) => (
    <svg 
      width={width} 
      height={height * 1.5} 
      viewBox="0 0 100 60" 
      fill="none" 
      className={cn(arcClassName)} 
      style={{ opacity }}
    >
      {/* Exact smile from brand identity - U-shape with left serif */}
      <path 
        d="M 10 5 L 10 15 Q 10 45 50 50 Q 90 45 90 15" 
        stroke="currentColor"
        strokeWidth={strokeWidth * 2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className={colorMap[color].replace('stroke-', 'text-')}
      />
    </svg>
  );
  if (variant === "single") {
    return <div className={cn("inline-flex", className)}>
        <SmileArc />
      </div>;
  }
  if (variant === "sequence") {
    return <div className={cn("flex items-center justify-center gap-2 md:gap-4", className)}>
        {[...Array(count)].map((_, i) => <SmileArc key={i} />)}
      </div>;
  }
  if (variant === "divider") {
    return <div className={cn("flex items-center justify-center gap-4", className)}>
        <div className="flex-1 h-px bg-border/50" />
        <div className="flex items-center gap-2">
          {[...Array(Math.min(count, 3))].map((_, i) => <SmileArc key={i} />)}
        </div>
        <div className="flex-1 h-px bg-border/50" />
      </div>;
  }
  if (variant === "scattered") {
    const positions = [{
      top: "10%",
      left: "5%",
      rotate: "-15deg"
    }, {
      top: "20%",
      right: "8%",
      rotate: "10deg"
    }, {
      top: "40%",
      left: "3%",
      rotate: "5deg"
    }, {
      top: "60%",
      right: "5%",
      rotate: "-10deg"
    }, {
      top: "75%",
      left: "8%",
      rotate: "15deg"
    }, {
      top: "85%",
      right: "10%",
      rotate: "-5deg"
    }];
    return <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
        {positions.slice(0, count).map((pos, i) => <div key={i} className="absolute" style={{
        top: pos.top,
        left: pos.left,
        right: pos.right,
        transform: `rotate(${pos.rotate})`
      }}>
            <SmileArc />
          </div>)}
      </div>;
  }
  return null;
};
export default SmilePattern;