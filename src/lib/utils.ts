import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { CALCULATOR_WORKS } from "@/content/calculator";
import type { RepairStage, WorkDefinition } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(n: number) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u202F");
}

export function defaultQuantity(work: WorkDefinition, area: number) {
  if (work.ratioToArea <= 0) return 1;
  return Math.max(1, Math.round(area * work.ratioToArea));
}

export function buildInitialChecked(
  stage: RepairStage,
): Record<string, boolean> {
  return Object.fromEntries(
    CALCULATOR_WORKS.map((work) => [work.id, work.stages.includes(stage)]),
  );
}

export function buildInitialQuantities(area: number): Record<string, number> {
  return Object.fromEntries(
    CALCULATOR_WORKS.map((work) => [work.id, defaultQuantity(work, area)]),
  );
}

export function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
