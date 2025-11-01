import { GeneratorClient } from "@/components/GeneratorClient";

export default function Page() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.18),_transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(99,102,241,0.12),_transparent_60%)]" />
      <div className="relative mx-auto min-h-screen w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-300/80">
              Faceless Production Suite
            </p>
            <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
              Agentic YouTube Shorts Generator
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-300">
              Transform raw ideas into ready-to-cut vertical content. This agent engineers the hook,
              script, visuals, captions, soundtrack, and CTA— optimized for faceless storytelling.
            </p>
          </div>
          <div className="space-y-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs uppercase tracking-wide text-emerald-200">
            <p>Outputs</p>
            <ul className="space-y-1 text-emerald-100/80">
              <li>• Voiceover script with delivery notes</li>
              <li>• Visual beat sheet & motion directions</li>
              <li>• B-roll roadmap + stock keywords</li>
              <li>• CTA overlays and caption cues</li>
              <li>• Soundtrack brief for music generation</li>
            </ul>
          </div>
        </div>

        <GeneratorClient />
      </div>
    </main>
  );
}
