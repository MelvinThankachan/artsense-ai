import { useState, useEffect } from "react";
import { Cpu, Sparkles, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type ClassificationModel = {
  id: string;
  name: string;
  icon: LucideIcon;
  disabled?: boolean;
  badge?: string;
}

const MODELS: ClassificationModel[] = [
  {
    id: "wikistyle",
    name: "WikiStyle · SigLIP2",
    icon: Sparkles,
  },
  {
    id: "custom",
    name: "Custom ViT",
    icon: Cpu,
    disabled: true,
    badge: "Soon",
  },
];

export function ModelSelector() {
  const [selectedId, setSelectedId] = useState<string>(MODELS[0].id);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const activeModel =
    MODELS.find((model) => model.id === selectedId) ?? MODELS[0];
  const ActiveIcon = activeModel.icon;

  return (
    <Select
      value={selectedId}
      onValueChange={(value) => {
        if (value) setSelectedId(value);
      }}
    >
      <SelectTrigger
        aria-label="Select classification model"
        className="w-auto min-w-44 h-9 rounded-full px-3.5 text-xs font-medium cursor-pointer"
      >
        <SelectValue>
          <span className="flex items-center gap-2">
            <ActiveIcon className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>{activeModel.name}</span>
          </span>
        </SelectValue>
      </SelectTrigger>

      <SelectContent
        align={isDesktop ? "start" : "center"}
        side="bottom"
        sideOffset={8}
        alignItemWithTrigger={false}
        className="w-64"
      >
        <SelectGroup>
          <SelectLabel className="text-xs font-normal text-muted-foreground">
            Classification Model
          </SelectLabel>

          {MODELS.map((model) => {
            const Icon = model.icon;
            return (
              <SelectItem
                key={model.id}
                value={model.id}
                disabled={model.disabled}
                className={
                  model.disabled
                    ? "py-2.5 pr-8 cursor-not-allowed"
                    : "py-2.5 pr-8 cursor-pointer"
                }
              >
                <span className="flex items-center gap-2">
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      model.disabled ? "" : "text-primary"
                    }`}
                  />
                  <span>{model.name}</span>
                  {model.badge && (
                    <Badge
                      variant="secondary"
                      className="text-[10px] px-1.5 py-0 ml-1"
                    >
                      {model.badge}
                    </Badge>
                  )}
                </span>
              </SelectItem>
            );
          })}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
