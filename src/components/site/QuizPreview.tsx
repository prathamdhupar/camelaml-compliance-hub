import { Check, X } from "lucide-react";
import { useState } from "react";
import { sampleQuestion } from "@/lib/content";

export function QuizPreview() {
  const [picked, setPicked] = useState<number | null>(null);
  const q = sampleQuestion;
  return (
    <div className="surface-card p-6 md:p-8">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Sample question · Typologies</span>
        <span>1 / 1</span>
      </div>
      <p className="mt-4 text-lg font-medium leading-snug md:text-xl">{q.q}</p>
      <div className="mt-6 grid gap-2.5">
        {q.options.map((o, i) => {
          const isAnswer = i === q.answer;
          const state = picked === null ? "idle" : isAnswer ? "right" : picked === i ? "wrong" : "dim";
          return (
            <button
              key={o}
              disabled={picked !== null}
              onClick={() => setPicked(i)}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-[15px] transition-all ${
                state === "idle"
                  ? "border-border hover:border-foreground/30 hover:bg-muted"
                  : state === "right"
                    ? "border-success bg-success/10"
                    : state === "wrong"
                      ? "border-destructive bg-destructive/10"
                      : "border-border opacity-50"
              }`}
            >
              <span>{o}</span>
              {state === "right" && <Check className="h-4 w-4 text-success" />}
              {state === "wrong" && <X className="h-4 w-4 text-destructive" />}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="animate-page-in mt-5 flex flex-col gap-3 rounded-xl bg-muted p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">{picked === q.answer ? "Correct." : "Not quite."}</span>{" "}
            {q.explain}
          </p>
          <button onClick={() => setPicked(null)} className="shrink-0 font-medium text-brand">
            Try again
          </button>
        </div>
      )}
    </div>
  );
}
