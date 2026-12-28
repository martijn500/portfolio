import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Browser UI colour, same value as --color-paper in globals.css */
export const PAPER_COLOR = "#ffc905";
