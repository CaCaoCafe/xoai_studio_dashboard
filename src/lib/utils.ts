import { clsx, type ClassValue } from "clsx";
import { differenceInDays, format } from "date-fns";
import { twMerge } from "tailwind-merge";
import { ObjectId } from "bson";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDateToYYYYMMDD(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

function calculateCustomDays(startDate: Date, endDate: Date): number {
  return differenceInDays(endDate, startDate) + 1;
}

export function isValidObjectId(id: string): boolean {
  if (ObjectId.isValid(id)) {
    if (String(new ObjectId(id)) === id) return true;
    return false;
  }
  return false;
}
