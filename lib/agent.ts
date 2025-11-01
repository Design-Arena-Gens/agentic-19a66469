import { buildSystemPrompt, buildUserPrompt } from "./promptTemplates";
import type { GenerationInputs, GenerationResult } from "./types";

const jsonSchema = {
  name: "FacelessShortPackage",
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      title: { type: "string" },
      narrativeSummary: { type: "string" },
      hook: { type: "string" },
      voiceover: {
        type: "array",
        minItems: 5,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            id: { type: "integer" },
            timestamp: { type: "string" },
            text: { type: "string" },
            delivery: { type: "string" }
          },
          required: ["id", "timestamp", "text", "delivery"]
        }
      },
      visuals: {
        type: "array",
        minItems: 5,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            id: { type: "integer" },
            timestamp: { type: "string" },
            sceneIdea: { type: "string" },
            motionDirection: { type: "string" },
            stockKeywords: {
              type: "array",
              items: { type: "string" }
            },
            captionOverlay: { type: "string" }
          },
          required: ["id", "timestamp", "sceneIdea", "motionDirection", "stockKeywords", "captionOverlay"]
        }
      },
      broll: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            id: { type: "integer" },
            description: { type: "string" },
            keywords: {
              type: "array",
              items: { type: "string" }
            },
            visualStyle: { type: "string" }
          },
          required: ["id", "description", "keywords", "visualStyle"]
        }
      },
      callToAction: {
        type: "object",
        additionalProperties: false,
        properties: {
          hook: { type: "string" },
          prompt: { type: "string" },
          overlay: { type: "string" }
        },
        required: ["hook", "prompt", "overlay"]
      },
      soundtrackPrompt: { type: "string" },
      editingNotes: {
        type: "array",
        items: { type: "string" }
      },
      recommendedAspectRatio: {
        type: "string",
        enum: ["9:16"]
      }
    },
    required: [
      "title",
      "narrativeSummary",
      "hook",
      "voiceover",
      "visuals",
      "broll",
      "callToAction",
      "soundtrackPrompt",
      "editingNotes",
      "recommendedAspectRatio"
    ]
  }
} as const;

export async function generateShort(inputs: GenerationInputs): Promise<GenerationResult> {
  if (!process.env.OPENAI_API_KEY) {
    return mockResponse(inputs);
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      response_format: { type: "json_schema", json_schema: jsonSchema },
      input: [
        {
          role: "system",
          content: [{ type: "text", text: buildSystemPrompt() }]
        },
        {
          role: "user",
          content: [{ type: "text", text: buildUserPrompt(inputs) }]
        }
      ]
    })
  });

  if (!response.ok) {
    const detail = await safeRead(response);
    throw new Error(`OpenAI request failed: ${response.status} ${response.statusText} ${detail}`);
  }

  const data = (await response.json()) as {
    output: Array<{ content: Array<{ type: string; text?: string }> }>;
  };

  const json = data.output?.[0]?.content?.find((item) => item.type === "output_text")?.text;

  if (!json) {
    throw new Error("OpenAI response missing JSON payload");
  }

  const parsed = JSON.parse(json) as GenerationResult;
  return parsed;
}

async function safeRead(response: Response) {
  try {
    return await response.text();
  } catch (error) {
    console.error("Failed to read error response", error);
    return "";
  }
}

function mockResponse(inputs: GenerationInputs): GenerationResult {
  const baseTimestamp = inputs.duration / 6;

  const beats = Array.from({ length: 6 }).map((_, index) => {
    const ts = Math.min(inputs.duration - 2, Math.round(baseTimestamp * index));
    return {
      id: index + 1,
      timestamp: `${ts}s`,
      sceneIdea: `Dynamic abstract motion graphic representing segment ${index + 1}.`,
      motionDirection: index % 2 === 0 ? "Push-in" : "Swirling zoom",
      stockKeywords: [inputs.prompt.split(" ")[0] ?? "energy", "motion", "bold"],
      captionOverlay: `Beat ${index + 1} caption.`
    };
  });

  return {
    title: `${inputs.prompt.slice(0, 36)}...`.replace(/\s+/g, " "),
    narrativeSummary: "Sample output generated locally because OPENAI_API_KEY is missing.",
    hook: "Unlock the secrets in 60 seconds!",
    voiceover: beats.map((beat) => ({
      id: beat.id,
      timestamp: beat.timestamp,
      text: `Voiceover line ${beat.id} for prompt: ${inputs.prompt}.`,
      delivery: inputs.tone === "motivational" ? "High energy" : "Conversational"
    })),
    visuals: beats,
    broll: beats.map((beat) => ({
      id: beat.id,
      description: `Abstract b-roll idea for beat ${beat.id} tied to ${inputs.prompt}.`,
      keywords: beat.stockKeywords,
      visualStyle: "High-contrast neon"
    })),
    callToAction: {
      hook: "Follow for daily shorts",
      prompt: "Drop a comment with your wildest idea!",
      overlay: "Follow • Like • Share"
    },
    soundtrackPrompt: "Energetic bass-heavy trap beat with cinematic risers, 140 BPM.",
    editingNotes: [
      "Use stutter cuts synced to transitions.",
      "Overlay animated captions with kinetic typography.",
      "Punch in subtle camera shakes on beat drops."
    ],
    recommendedAspectRatio: "9:16"
  };
}
