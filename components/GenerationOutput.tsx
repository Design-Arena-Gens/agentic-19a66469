"use client";

import type { GenerationResult } from "@/lib/types";
import { Fragment } from "react";

type Props = {
  result: GenerationResult | null;
  error: string | null;
};

export function GenerationOutput({ result, error }: Props) {
  if (error) {
    return (
      <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-6 text-sm text-red-200">
        {error}
      </div>
    );
  }

  if (!result) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 text-sm text-slate-400">
        Your production blueprint will appear here. Provide a detailed prompt to get started.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/60">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-white">{result.title}</h2>
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-wide text-emerald-200">
            {result.recommendedAspectRatio}
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-300">{result.narrativeSummary}</p>
        <div className="mt-6 rounded-xl border border-fuchsia-500/40 bg-fuchsia-500/10 p-4 text-sm text-fuchsia-100">
          <p className="text-xs uppercase tracking-wide text-fuchsia-200">Hook</p>
          <p className="mt-1 text-base font-semibold">{result.hook}</p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/60">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Voiceover Script
          </h3>
          <div className="mt-4 space-y-4 text-sm">
            {result.voiceover.map((line) => (
              <article
                key={line.id}
                className="rounded-lg border border-slate-800 bg-slate-900/80 p-4"
              >
                <header className="flex items-center justify-between text-xs text-slate-400">
                  <span>Beat {line.id}</span>
                  <span>{line.timestamp}</span>
                </header>
                <p className="mt-2 text-sm text-slate-100">{line.text}</p>
                <p className="mt-2 text-xs uppercase tracking-wide text-emerald-300">
                  Delivery: {line.delivery}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/60">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Visual Blueprint
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              {result.visuals.map((visual) => (
                <article
                  key={visual.id}
                  className="rounded-lg border border-slate-800 bg-slate-900/80 p-4"
                >
                  <header className="flex items-center justify-between text-xs text-slate-400">
                    <span>Shot {visual.id}</span>
                    <span>{visual.timestamp}</span>
                  </header>
                  <p className="mt-2 text-sm text-slate-100">{visual.sceneIdea}</p>
                  <p className="mt-2 text-xs text-slate-400">Motion: {visual.motionDirection}</p>
                  {visual.stockKeywords.length > 0 && (
                    <p className="mt-2 text-xs text-slate-400">
                      Keywords: {visual.stockKeywords.join(", ")}
                    </p>
                  )}
                  <p className="mt-2 text-xs uppercase tracking-wide text-fuchsia-200">
                    Overlay: {visual.captionOverlay}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/60">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              B-Roll & Assets
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {result.broll.map((item) => (
                <li key={item.id} className="rounded-lg border border-slate-800 bg-slate-900/80 p-4">
                  <p className="text-slate-100">{item.description}</p>
                  <p className="mt-1 text-xs text-slate-400">Keywords: {item.keywords.join(", ")}</p>
                  <p className="mt-1 text-xs uppercase tracking-wide text-blue-200">
                    Style: {item.visualStyle}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/60">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Editing Workflow Notes
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            {result.editingNotes.map((note, index) => (
              <li key={index} className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
                {note}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/60">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Call To Action
            </h3>
            <p className="mt-3 text-sm text-slate-100">{result.callToAction.hook}</p>
            <p className="mt-2 text-xs text-slate-400">CTA Prompt: {result.callToAction.prompt}</p>
            <p className="mt-2 text-xs uppercase tracking-wide text-fuchsia-200">
              Overlay: {result.callToAction.overlay}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/60">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Soundtrack Brief
            </h3>
            <p className="mt-3 text-sm text-slate-100">{result.soundtrackPrompt}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
