import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      className={cn("h-6 w-6", props.className)}
    >
      <path d="M8.5 3a2.5 2.5 0 0 1 3 2.5v1" />
      <path d="M15.5 3a2.5 2.5 0 0 0-3 2.5v1" />
      <path d="M12 21a8 8 0 0 0 8-8v-3a4 4 0 0 0-4-4h-2a4 4 0 0 0-4 4v3a8 8 0 0 0 8 8Z" />
    </svg>
  );
}
