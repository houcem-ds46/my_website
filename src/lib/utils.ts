import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Prefix a root-relative URL with the GitHub Pages basePath (empty locally). */
export function withBasePath(src: string) {
  if (!src.startsWith("/")) return src
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`
}
