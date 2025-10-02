import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";


// Utility function to merge class names with Tailwind
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}


// Utility function to format a number with currency
export function formatCurrency(
  amount: number,
  currency: string = "USD",
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    ...options,
  }).format(amount);
}


// Utility function to generate a unique ID
export function generateUniqueId(prefix: string = "id"): string {
  return `${prefix}-${Math.random().toString(36).substring(2, 9)}`;
}


// Utility function to truncate text
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength) + "...";
}


// Utility function to format date
export function formatDate(
  date: Date,
  options?: Intl.DateTimeFormatOptions
): string {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...options,
  }).format(date);
}


// Utility function to debounce function calls
export function debounce<A extends unknown[]>(
  func: (...args: A) => void,
  wait: number
): (...args: A) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;


  return function (...args: A) {
    const later = () => {
      timeout = null;
      func(...args);
    };
    if (timeout !== null) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}


// Utility function to throttle function calls
export function throttle<A extends unknown[]>(
  func: (...args: A) => void,
  limit: number
): (...args: A) => void {
  let inThrottle: boolean = false;


  return function (...args: A) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}
