"use client";

import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { matchIntent, type ChatLink, type Knowledge } from "@/lib/studioChat";

interface Message {
  readonly role: "bot" | "user";
  readonly text: string;
  readonly links?: readonly ChatLink[];
  readonly chips?: readonly string[];
}

export function StudioChat({ knowledge }: { readonly knowledge: Knowledge }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);
  const [messages, setMessages] = useState<readonly Message[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
    }
  }, [messages, open, reduce]);

  const openChat = () => {
    setOpen(true);
    setEverOpened(true);
    setMessages((prev) =>
      prev.length === 0
        ? [{ role: "bot", text: knowledge.greeting, chips: knowledge.starters }]
        : prev,
    );
  };

  const answer = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const entry = matchIntent(clean, knowledge.entries) ?? knowledge.fallback;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: clean },
      {
        role: "bot",
        text: entry.answer,
        links: entry.links,
        chips: entry.chips ?? knowledge.starters,
      },
    ]);
  };

  const send = () => {
    answer(input);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <>
      {/* launcher */}
      {!open && (
        <div className="fixed bottom-5 end-5 z-[60] flex flex-col items-center gap-2">
          {!everOpened && !reduce && (
            <span className="animate-bounce rounded-full bg-accent-button px-3 py-1 text-xs font-semibold text-white shadow-glow">
              יש שאלה? ↓
            </span>
          )}
          <button
            type="button"
            onClick={openChat}
            aria-label="פתיחת צ׳אט עם Multi Studio"
            className="group flex items-center gap-2.5 rounded-full border border-white/10 bg-obsidian/90 py-2 pe-2 ps-4 shadow-card backdrop-blur transition-transform hover:scale-[1.03]"
          >
            <span className="text-sm font-semibold text-ivory">שאלו אותנו</span>
            <span className="grid h-10 w-10 place-items-center overflow-visible">
              <img src="/logo-mark.png" alt="" aria-hidden className="h-10 w-10 object-contain" />
            </span>
          </button>
        </div>
      )}

      {/* panel */}
      {open && (
        <div
          role="dialog"
          aria-label="צ׳אט עם Multi Studio"
          className="fixed bottom-5 end-5 z-[60] flex h-[560px] max-h-[82vh] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-white/10 bg-obsidian shadow-card"
        >
          {/* header */}
          <div className="flex items-center gap-3 border-b border-white/[0.08] bg-obsidian-800 px-4 py-3">
            <img src="/logo-mark.png" alt="" aria-hidden className="h-9 w-9 object-contain" />
            <div className="leading-tight">
              <p dir="ltr" className="text-start font-display text-sm font-semibold text-ivory">Multi Studio</p>
              <p className="text-xs text-slatecool">נציג הסטודיו · כאן לכל שאלה</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="סגירת הצ׳אט"
              className="ms-auto grid h-8 w-8 place-items-center rounded-lg text-slatecool transition-colors hover:bg-white/[0.06] hover:text-ivory"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          {/* messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-start" : "flex justify-end"}>
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] rounded-2xl rounded-ss-sm bg-accent-button px-3.5 py-2.5 text-sm text-white"
                      : "max-w-[88%] rounded-2xl rounded-se-sm bg-white/[0.06] px-3.5 py-2.5 text-sm text-ivory"
                  }
                >
                  <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
                  {m.links && m.links.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {m.links.map((l) => (
                        <Link
                          key={l.href + l.label}
                          href={l.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-lg border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent transition-colors hover:bg-accent/20"
                        >
                          {l.label}
                          <span aria-hidden>←</span>
                        </Link>
                      ))}
                    </div>
                  )}
                  {m.role === "bot" && i === messages.length - 1 && m.chips && m.chips.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {m.chips.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => answer(c)}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-ivory transition-colors hover:border-accent/40 hover:text-accent"
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex items-center gap-2 border-t border-white/[0.08] bg-obsidian-800 px-3 py-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="כתבו שאלה…"
              aria-label="הקלדת הודעה"
              dir="auto"
              className="flex-1 rounded-xl border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-slatecool/60 focus:border-accent/50 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="שליחה"
              disabled={!input.trim()}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-button text-white transition-opacity disabled:opacity-40"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M20 4 3 11l6 2 2 6 9-15Z" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
