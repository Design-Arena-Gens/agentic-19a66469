export type GenerationInputs = {
  prompt: string;
  tone: "educational" | "motivational" | "story" | "promotional" | "satire";
  duration: 30 | 45 | 60;
  language: "en" | "es" | "de" | "fr" | "pt";
  platformFocus: "youtube_shorts" | "reels" | "tiktok";
  includeSubtitles: boolean;
};

export type VisualBeat = {
  id: number;
  timestamp: string;
  sceneIdea: string;
  motionDirection: string;
  stockKeywords: string[];
  captionOverlay: string;
};

export type VoiceoverLine = {
  id: number;
  timestamp: string;
  text: string;
  delivery: string;
};

export type BrollCue = {
  id: number;
  description: string;
  keywords: string[];
  visualStyle: string;
};

export type CallToAction = {
  hook: string;
  prompt: string;
  overlay: string;
};

export type GenerationResult = {
  title: string;
  narrativeSummary: string;
  hook: string;
  voiceover: VoiceoverLine[];
  visuals: VisualBeat[];
  broll: BrollCue[];
  callToAction: CallToAction;
  soundtrackPrompt: string;
  editingNotes: string[];
  recommendedAspectRatio: "9:16";
};
