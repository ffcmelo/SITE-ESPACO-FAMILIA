import { cn } from "@/lib/utils";

interface SmileDecorationProps {
    className?: string;
    color?: string;
    size?: number | string;
}

const SmileDecoration = ({ className, color = "currentColor", size = 100 }: SmileDecorationProps) => {
    return (
        <svg
            width={size}
            height={typeof size === "number" ? size / 2 : size}
            viewBox="0 0 100 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={cn("", className)}
            style={{ color: color }}
        >
            <path
                d="M10 10 C 10 10, 50 60, 90 10"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
            />
            {/* Serifs/Ticks at the ends */}
            <path d="M5 10 L15 10" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
            <path d="M85 10 L95 10" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
        </svg>
    );
};

export default SmileDecoration;
