import { cn } from "@/lib/utils";
import smileDetail from "@/assets/smile-detail.png";

interface SmileDecorationProps {
    className?: string;
    size?: number | string;
}

const SmileDecoration = ({ className, size = 100 }: SmileDecorationProps) => {
    return (
        <img
            src={smileDetail}
            alt="Detalhe do Sorriso"
            className={cn("select-none pointer-events-none", className)}
            style={{
                width: size,
                height: "auto"
            }}
        />
    );
};

export default SmileDecoration;
