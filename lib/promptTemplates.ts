import { GenerationInputs } from "./types";

export const buildSystemPrompt = () => `You are a world-class short-form video director and post-production supervisor.
Your job is to transform a user prompt into a full creative package for a faceless YouTube Short.
Respond in JSON that matches the provided schema exactly. Use tight, punchy writing ideal for 9:16 shorts.
`;

export const buildUserPrompt = (inputs: GenerationInputs) => {
  const durationWindow = inputs.duration === 30 ? "25-35" : inputs.duration === 45 ? "40-50" : "55-65";

  return `Primary prompt: ${inputs.prompt}
Target duration: ${inputs.duration} seconds (keep beats within ${durationWindow} seconds total)
Tone: ${inputs.tone}
Language: ${inputs.language}
Platform focus: ${inputs.platformFocus}
Include subtitle directions: ${inputs.includeSubtitles ? "yes" : "no"}
Prioritize faceless storytelling strategies with dynamic motion and text overlays.`;
};
