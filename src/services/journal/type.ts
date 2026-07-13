export type CreateJournalRequest = {
  title?: string | null;
  content: string;
  mode?: JournalMode;
  dominant_emotion?: JournalEmotion | null;
  is_crisis?: boolean;
  context_data?: string | null;
};

export type JournalMode = "reflective" | "free_write";

export type JournalEmotion =
  | "Senang"
  | "Sedih"
  | "Marah"
  | "Cemas"
  | "Tenang"
  | "Lelah"
  | "Harapan"
  | "Kecewa"
  | "Malu"
  | "Bersalah"
  | "Kesepian"
  | "Bingung"
  | "Hampa"
  | "Stres"
  | "Syukur"
  | "Lainnya";

export type ReflectionSummary = {
  position: number;
  summary_text: string;
};

export type ReflectionHiddenLanguage = {
  position: number;
  hidden_language: string;
};

export type ReflectionEmotionScore = {
  label: JournalEmotion;
  percentage: number;
};

export type JournalReflection = {
  validation?: string | null;
  growth_prompt?: string | null;
  dominant_emotion?: JournalEmotion | null;
  summaries?: ReflectionSummary[];
  hidden_languages?: ReflectionHiddenLanguage[];
  emotion_scores?: ReflectionEmotionScore[];
};

export type JournalEntry = {
  id: number;
  title?: string | null;
  content: string;
  mode?: JournalMode;
  dominant_emotion?: JournalEmotion | null;
  is_crisis: boolean;
  reflection?: JournalReflection | null;
  created_at: string;
  updated_at: string;
};

export type JournalListParams = {
  page?: number;
  page_size?: number;
  title?: string;
};

export type JournalListResponse = {
  data: JournalEntry[];
  total: number;
  page: number;
  page_size: number;
};
