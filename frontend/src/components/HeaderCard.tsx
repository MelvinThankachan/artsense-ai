import { Palette } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ModeToggle } from "@/components/ui/mode-toggle";

export function HeaderCard() {
  return (
    <Card className="relative">
      <div className="absolute top-4 right-4">
        <ModeToggle />
      </div>

      <CardHeader className="text-center space-y-2 pt-10 sm:pt-6">
        <div className="mx-auto inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
          <Palette className="w-3.5 h-3.5" />
          <span>SigLIP2 · 137 WikiArt Movements</span>
        </div>
        <CardTitle className="text-3xl font-bold tracking-tight">
          ArtSense AI
        </CardTitle>
        <CardDescription className="text-muted-foreground text-sm">
          Upload a painting to identify its broad artistic era and specific
          movement
        </CardDescription>
      </CardHeader>
    </Card>
  );
}
