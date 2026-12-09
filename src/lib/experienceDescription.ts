export type ExperienceDescription = {
  summary: string;
  highlights: string[];
};

// Tolerates legacy plain-string values stored before the schema change.
export const parseDescription = (value: unknown): ExperienceDescription | null => {
  if (!value) return null;
  if (typeof value === "string") return { summary: value, highlights: [] };
  if (typeof value !== "object") return null;
  const { summary, highlights } = value as Record<string, unknown>;
  return {
    summary: typeof summary === "string" ? summary : "",
    highlights: Array.isArray(highlights)
      ? highlights.filter((h): h is string => typeof h === "string")
      : [],
  };
};
