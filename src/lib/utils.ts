import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Merges wrapper defaults with a class name that may depend on primitive state. */
export function mergeStateClassName<State>(
  className: string | ((state: State) => string | undefined) | undefined,
  ...defaults: ClassValue[]
): string | ((state: State) => string) {
  return typeof className === "function"
    ? (state) => cn(...defaults, className(state))
    : cn(...defaults, className)
}
