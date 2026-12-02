import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type LabeledProgressProps = {
  value: number;
  label: string;
  sublabel?: string;
  displayValue?: string;
  className?: string;
};

export function LabeledProgress({
  value,
  label,
  sublabel,
  displayValue,
  className,
}: LabeledProgressProps) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const clampedValue = Math.min(100, Math.max(0, value));
  const formattedText = displayValue ?? `${clampedValue.toFixed(2)}%`;

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(clampedValue);
    }, 50);

    return () => clearTimeout(timer);
  }, [clampedValue]);

  const renderCenteredContent = (isFilledLayer: boolean) => (
    <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 text-xs sm:text-sm select-none w-full overflow-hidden">
      <span className="font-semibold truncate">{label}</span>
      {sublabel && (
        <span
          className={cn(
            "hidden sm:inline-block text-xs px-2 py-0.5 rounded-full shrink-0",
            isFilledLayer
              ? "bg-primary-foreground/20 text-primary-foreground"
              : "bg-background/80 text-muted-foreground border border-border/50",
          )}
        >
          {sublabel}
        </span>
      )}
      <span className="font-bold shrink-0">· {formattedText}</span>
    </div>
  );

  return (
    <div
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`${label} ${formattedText}`}
      className={cn(
        "relative h-11 w-full overflow-hidden rounded-lg border border-border bg-muted/60",
        className,
      )}
    >
      {/* Bottom Layer: Unfilled Track with Standard Theme Foreground Text */}
      <div className="absolute inset-0 flex items-center justify-center text-foreground">
        {renderCenteredContent(false)}
      </div>

      {/* Top Layer: Primary Fill with Inverted Primary-Foreground Text Clipped Left-to-Right */}
      <div
        className="absolute inset-0 flex items-center justify-center bg-primary text-primary-foreground transition-[clip-path] duration-700 ease-out"
        style={{
          clipPath: `inset(0 ${100 - animatedValue}% 0 0)`,
        }}
      >
        {renderCenteredContent(true)}
      </div>
    </div>
  );
}
