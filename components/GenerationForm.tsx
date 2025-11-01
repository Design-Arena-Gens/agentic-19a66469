"use client";

import { useState } from "react";
import type { GenerationInputs } from "@/lib/types";

const defaultInputs: GenerationInputs = {
  prompt: "Teach the audience a surprising productivity hack using AI tools",
  tone: "educational",
  duration: 60,
  language: "en",
  platformFocus: "youtube_shorts",
  includeSubtitles: true
};

type Props = {
  disabled: boolean;
  onSubmit: (payload: GenerationInputs) => Promise<void>;
};

export function GenerationForm({ disabled, onSubmit }: Props) {
  const [form, setForm] = useState<GenerationInputs>(defaultInputs);
  const [errors, setErrors] = useState<string | null>(null);

  const handleChange = (key: keyof GenerationInputs, value: unknown) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors(null);

    if (form.prompt.trim().length < 10) {
      setErrors("Prompt must be at least 10 characters long.");
      return;
    }

    await onSubmit({ ...form, prompt: form.prompt.trim() });
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-200" htmlFor="prompt">
          Creative prompt
        </label>
        <textarea
          id="prompt"
          value={form.prompt}
          onChange={(event) => handleChange("prompt", event.target.value)}
          placeholder="Explain your idea, topic, or story in detail..."
          className="w-full min-h-[140px] rounded-lg border border-slate-800 bg-slate-900/70 p-4 text-[15px] text-slate-100 shadow-inner focus:border-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/40"
          disabled={disabled}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-200" htmlFor="tone">
            Tone
          </label>
          <select
            id="tone"
            value={form.tone}
            onChange={(event) => handleChange("tone", event.target.value as GenerationInputs["tone"])}
            className="w-full rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-sm focus:border-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/40"
            disabled={disabled}
          >
            <option value="educational">Educational</option>
            <option value="motivational">Motivational</option>
            <option value="story">Narrative / Story</option>
            <option value="promotional">Promotional</option>
            <option value="satire">Satire / Parody</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-200" htmlFor="duration">
            Target duration
          </label>
          <select
            id="duration"
            value={form.duration}
            onChange={(event) => handleChange("duration", Number(event.target.value) as GenerationInputs["duration"])}
            className="w-full rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-sm focus:border-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/40"
            disabled={disabled}
          >
            <option value={30}>30 seconds</option>
            <option value={45}>45 seconds</option>
            <option value={60}>60 seconds</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-200" htmlFor="language">
            Language
          </label>
          <select
            id="language"
            value={form.language}
            onChange={(event) => handleChange("language", event.target.value as GenerationInputs["language"])}
            className="w-full rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-sm focus:border-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/40"
            disabled={disabled}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="de">German</option>
            <option value="fr">French</option>
            <option value="pt">Portuguese</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-200" htmlFor="platform">
            Platform focus
          </label>
          <select
            id="platform"
            value={form.platformFocus}
            onChange={(event) => handleChange(
              "platformFocus",
              event.target.value as GenerationInputs["platformFocus"]
            )}
            className="w-full rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-sm focus:border-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/40"
            disabled={disabled}
          >
            <option value="youtube_shorts">YouTube Shorts</option>
            <option value="reels">Instagram Reels</option>
            <option value="tiktok">TikTok</option>
          </select>
        </div>
      </div>

      <label className="flex items-center gap-3 text-sm text-slate-300">
        <input
          type="checkbox"
          checked={form.includeSubtitles}
          onChange={(event) => handleChange("includeSubtitles", event.target.checked)}
          className="h-4 w-4 rounded border-slate-700 bg-slate-900 accent-fuchsia-500"
          disabled={disabled}
        />
        Include caption overlay cues
      </label>

      {errors && <p className="rounded-lg border border-fuchsia-500/50 bg-fuchsia-500/10 p-3 text-sm text-fuchsia-200">{errors}</p>}

      <button
        type="submit"
        disabled={disabled}
        className="inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-fuchsia-500/30 transition hover:shadow-fuchsia-500/50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {disabled ? "Generating..." : "Generate YouTube Short Blueprint"}
      </button>
    </form>
  );
}
