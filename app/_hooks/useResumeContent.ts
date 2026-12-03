"use client";

import { getResumeContent, type ResumeContent } from "@/app/_content/resume";
import {
  useLocalizedContent,
  type LocalizedContent,
} from "@/app/_hooks/useLocalizedContent";

export type LocalizedResumeContent = LocalizedContent<ResumeContent>;

export const useResumeContent = (): LocalizedResumeContent => useLocalizedContent(getResumeContent);
