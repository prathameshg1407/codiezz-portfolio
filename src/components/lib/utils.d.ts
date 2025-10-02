import { type ClassValue } from "clsx";

export declare function cn(...inputs: ClassValue[]): string;
export declare function formatCurrency(amount: number, currency?: string, options?: Intl.NumberFormatOptions): string;
export declare function generateUniqueId(prefix?: string): string;
export declare function truncateText(text: string, maxLength: number): string;
export declare function formatDate(date: Date, options?: Intl.DateTimeFormatOptions): string;

// Corrected Declarations
export declare function debounce<A extends unknown[], R>(func: (...args: A) => R, wait: number): (...args: A) => void;
export declare function throttle<A extends unknown[], R>(func: (...args: A) => R, limit: number): (...args: A) => void;
