import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Stage } from "@/lib/legeseb/model";
import { cn } from "@/lib/utils";

interface ProspectProgressProps {
  stages: Stage[];
  stageId: string;
  onStageChange: (stageId: string) => void;
}

export function ProspectProgress({ stages, stageId, onStageChange }: ProspectProgressProps) {
  const currentIndex = stages.findIndex((stage) => stage.id === stageId);
  const currentStage = stages[currentIndex];

  return (
    <section aria-label="Prospect progress" className="space-y-4 border-y border-border py-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold">Lead progress</h2>
        <p aria-live="polite" className="text-xs text-muted-foreground">
          {currentStage ? `Stage ${currentIndex + 1} of ${stages.length} · ${currentStage.name}` : "Stage not assigned"}
        </p>
      </div>
      <ol className="flex flex-col sm:flex-row" aria-label="Pipeline stages">
        {stages.map((stage, index) => {
          const active = index === currentIndex;
          const passed = currentIndex >= 0 && index < currentIndex;
          return (
            <li key={stage.id} className="relative min-w-0 flex-1">
              {index < stages.length - 1 && (
                <span aria-hidden="true" className={cn(
                  "absolute left-4 top-4 h-full w-0.5 sm:left-1/2 sm:h-0.5 sm:w-full",
                  passed ? "bg-accent" : "bg-border",
                )} />
              )}
              <Button
                variant="ghost"
                aria-label={`Set stage to ${stage.name}`}
                aria-current={active ? "step" : undefined}
                disabled={active}
                title={stage.name}
                onClick={() => onStageChange(stage.id)}
                className="relative h-auto w-full justify-start gap-3 rounded-none px-0 py-2 text-left hover:bg-transparent hover:text-primary disabled:opacity-100 sm:flex-col sm:justify-start sm:gap-2 sm:px-1 sm:py-0 sm:text-center"
              >
                <span className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs",
                  active ? "border-primary bg-primary text-primary-foreground" : passed ? "border-accent bg-accent text-accent-foreground" : "border-border bg-background text-muted-foreground",
                )}>
                  {passed ? <Check aria-hidden="true" /> : index + 1}
                </span>
                <span className={cn("min-h-10 min-w-0 content-center whitespace-normal break-words text-xs sm:w-full", active ? "font-semibold text-primary" : "text-muted-foreground")}>
                  {stage.name}
                </span>
              </Button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}