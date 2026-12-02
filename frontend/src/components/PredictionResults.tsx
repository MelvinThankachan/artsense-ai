import { forwardRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LabeledProgress } from "@/components/ui/labeled-progress";
import { type PredictionResponse } from "@/types/classification";

interface PredictionResultsProps {
  results: PredictionResponse;
}

export const PredictionResults = forwardRef<
  HTMLDivElement,
  PredictionResultsProps
>(function PredictionResults({ results }, ref) {
  return (
    <div
      ref={ref}
      className="flex flex-col justify-between space-y-6 h-full scroll-mt-6"
    >
      {/* Primary Era Highlight */}
      <Card className="bg-primary text-primary-foreground border-primary shadow-md">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-1">
            <Badge
              variant="secondary"
              className="bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/20 border-transparent"
            >
              Primary Art Era
            </Badge>
          </div>
          <CardTitle className="text-2xl text-primary-foreground">
            {results.broad_eras[0].era}
          </CardTitle>
          <CardDescription className="text-base font-semibold text-primary-foreground/85">
            {results.broad_eras[0].confidence}% Aggregated Confidence
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Broad Eras Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Broad Movement Distribution
          </CardTitle>
          <CardDescription>
            Combined probability across related historical movements
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {results.broad_eras.map((item) => (
            <LabeledProgress
              key={item.era}
              value={item.confidence}
              label={item.era}
              displayValue={`${item.confidence}%`}
            />
          ))}
        </CardContent>
      </Card>

      {/* Fine-Grained Top 5 Sub-Styles */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Top 5 Specific Styles (Across 137 Classes)
          </CardTitle>
          <CardDescription>
            Bars scaled relative to the top sub-style match
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {results.top_styles.map((item) => {
            const relativeWidth =
              (item.confidence / results.top_styles[0].confidence) * 100;
            return (
              <LabeledProgress
                key={item.style}
                value={relativeWidth}
                label={item.style}
                sublabel={item.era}
                displayValue={`${item.confidence}%`}
              />
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
});
