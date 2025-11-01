"use client";

import { useState, useTransition } from "react";
import { GenerationForm } from "./GenerationForm";
import { GenerationOutput } from "./GenerationOutput";
import type { GenerationInputs, GenerationResult } from "@/lib/types";

export function GeneratorClient() {
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (payload: GenerationInputs) => {
    startTransition(async () => {
      setError(null);
      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          const data = (await response.json().catch(() => null)) as { message?: string } | null;
          throw new Error(data?.message ?? "Failed to generate script");
        }

        const data = (await response.json()) as GenerationResult;
        setResult(data);
      } catch (caught) {
        console.error(caught);
        setError(caught instanceof Error ? caught.message : "Unexpected error");
      }
    });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/60">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-white">
              Prompt-to-Shorts Agent Console
            </h1>
            <p className="text-sm text-slate-300">
              Feed the agent a detailed prompt and receive a faceless YouTube Short blueprint with
              voiceover, motion cues, captions, b-roll, soundtrack notes, and call-to-action guidance.
            </p>
          </div>
        </div>

        <GenerationForm disabled={isPending} onSubmit={handleSubmit} />
      </div>

      <GenerationOutput error={error} result={result} />
    </div>
  );
}
