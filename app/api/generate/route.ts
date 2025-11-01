import { NextResponse } from "next/server";
import { generateShort } from "@/lib/agent";
import type { GenerationInputs } from "@/lib/types";

const allowedTones = new Set([
  "educational",
  "motivational",
  "story",
  "promotional",
  "satire"
]);

const allowedDurations = new Set([30, 45, 60]);
const allowedLanguages = new Set(["en", "es", "de", "fr", "pt"]);
const allowedPlatforms = new Set([
  "youtube_shorts",
  "reels",
  "tiktok"
]);

function sanitizePayload(payload: unknown): GenerationInputs {
  if (typeof payload !== "object" || payload === null) {
    throw new Error("Invalid payload");
  }

  const {
    prompt,
    tone = "educational",
    duration = 60,
    language = "en",
    platformFocus = "youtube_shorts",
    includeSubtitles = true
  } = payload as Record<string, unknown>;

  if (typeof prompt !== "string" || prompt.trim().length < 10) {
    throw new Error("Prompt must be at least 10 characters long");
  }

  if (!allowedTones.has(tone as string)) {
    throw new Error("Unsupported tone option");
  }

  if (!allowedDurations.has(duration as number)) {
    throw new Error("Unsupported duration option");
  }

  if (!allowedLanguages.has(language as string)) {
    throw new Error("Unsupported language option");
  }

  if (!allowedPlatforms.has(platformFocus as string)) {
    throw new Error("Unsupported platform option");
  }

  return {
    prompt: prompt.trim(),
    tone: tone as GenerationInputs["tone"],
    duration: duration as GenerationInputs["duration"],
    language: language as GenerationInputs["language"],
    platformFocus: platformFocus as GenerationInputs["platformFocus"],
    includeSubtitles: Boolean(includeSubtitles)
  };
}

export async function POST(request: Request) {
  try {
    const raw = (await request.json()) as unknown;
    const payload = sanitizePayload(raw);
    const result = await generateShort(payload);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Generation failed", error);
    return NextResponse.json(
      {
        message: error instanceof Error ? error.message : "Unexpected error"
      },
      { status: 400 }
    );
  }
}
