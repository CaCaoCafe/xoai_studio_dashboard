import { clsx, type ClassValue } from "clsx"
import { differenceInDays, format } from "date-fns";
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDateToYYYYMMDD(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

function calculateCustomDays(startDate: Date, endDate: Date): number {
  return differenceInDays(endDate, startDate) + 1;
}
