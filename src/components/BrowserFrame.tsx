import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface BrowserFrameProps {
  readonly host: string;
  readonly children: ReactNode;
  readonly className?: string;
}

/** A refined browser chrome wrapper used for every project preview. */
export function BrowserFrame({ host, children, className }: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-white/[0.08] bg-obsidian-800 shadow-card",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/[0.06] bg-obsidian-700/60 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div
          className="mx-auto flex max-w-[70%] flex-1 items-center justify-center gap-2 truncate rounded-md bg-obsidian/70 px-3 py-1 text-[11px] text-slatecool"
          dir="ltr"
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
            className="shrink-0 text-champagne/70"
          >
            <path
              d="M12 2a7 7 0 0 0-7 7v3H4v10h16V12h-1V9a7 7 0 0 0-7-7Zm5 10H7V9a5 5 0 0 1 10 0v3Z"
              fill="currentColor"
            />
          </svg>
          <span className="truncate">{host}</span>
        </div>
      </div>
      <div className="relative aspect-[16/10] w-full">{children}</div>
    </div>
  );
}
