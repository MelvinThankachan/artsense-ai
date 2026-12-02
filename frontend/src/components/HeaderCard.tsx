import { Card } from "@/components/ui/card";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { ModelSelector } from "@/components/ModelSelector";

export function HeaderCard() {
  return (
    <Card className="relative px-4 py-4 sm:px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-3">
        {/* Left on Desktop / Second Row on Mobile: Model Selector */}
        <div className="order-2 md:order-1 flex justify-center md:justify-start">
          <ModelSelector />
        </div>

        {/* Center on Desktop / Top Row on Mobile: Title & Subtitle */}
        <div className="order-1 md:order-2 text-center space-y-0.5 px-10 md:px-0">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            ArtSense AI
          </h1>
          <p className="text-muted-foreground text-xs">
            Identify artistic eras &amp; 137 movements
          </p>
        </div>

        {/* Right on Desktop / Top-Right Corner on Mobile: Theme Switcher */}
        <div className="order-3 absolute top-3.5 right-4 md:static md:flex md:justify-end">
          <ModeToggle />
        </div>
      </div>
    </Card>
  );
}
