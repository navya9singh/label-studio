import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
/**
 * Smart merge class names
 */
export function cn(...inputs) {
    return clsx(inputs);
}
/**
 * Merge class names + merge optimize Tailwind classes
 */
export function cnm(...input) {
    return twMerge(cn(input));
}
//# sourceMappingURL=utils.js.map