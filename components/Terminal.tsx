'use client';

import { createPortal } from 'react-dom';
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { COMPLETIONS, commonPrefix, runCommand, SECTIONS, type CommandContext } from '@/lib/commands';

type Entry = { id: number; input?: string; output: ReactNode };

const INTRO = 'tommcclean hello-world';
const SUGGESTIONS = [
  'tommcclean --help',
  'tommcclean apps',
  'tommcclean career',
  'tommcclean projects',
  'tommcclean contact',
];

/** Runs a command in the hero terminal from anywhere on the page. */
export const RUN_EVENT = 'tm:run';

function Prompt() {
  return (
    <span className="mr-[1ch] shrink-0 select-none">
      <span className="text-term">thomas@bristol</span>
      <span className="text-muted">:</span>
      <span className="text-sky">~</span>
      <span className="text-muted">$</span>
    </span>
  );
}

export default function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  // Full screen once the visitor uses the terminal; Esc, the close button or `exit` puts it back.
  const [full, setFull] = useState(false);
  const fullRef = useRef(false);
  const enterFull = useCallback(() => {
    fullRef.current = true;
    setFull(true);
  }, []);
  const leaveFull = useCallback(() => {
    if (!fullRef.current) return false;
    fullRef.current = false;
    setFull(false);
    return true;
  }, []);
  const nextId = useRef(0);
  const shellRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const historyRef = useRef<string[]>([]);
  useEffect(() => {
    historyRef.current = history;
  }, [history]);
  // The intro stops for good the moment the visitor does anything themselves.
  const introOver = useRef(false);
  const stopIntro = () => {
    introOver.current = true;
  };

  const push = useCallback((entry: Omit<Entry, 'id'>) => {
    setEntries((prev) => [...prev, { ...entry, id: nextId.current++ }]);
  }, []);

  const run = useCallback(
    (line: string) => {
      const trimmed = line.trim();
      const nextHistory = trimmed ? [...historyRef.current, trimmed] : historyRef.current;
      let cleared = false;
      const ctx: CommandContext = {
        history: nextHistory,
        clear: () => {
          cleared = true;
        },
        exit: leaveFull,
        open: (url) => window.open(url, '_blank', 'noopener,noreferrer'),
        goto: (section) => {
          if (!(SECTIONS as readonly string[]).includes(section)) return false;
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const go = () => {
            if (section === 'top') window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
            else document.getElementById(section)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
          };
          // Leave full screen first, so the page is there to scroll to.
          if (leaveFull()) requestAnimationFrame(() => requestAnimationFrame(go));
          else go();
          return true;
        },
      };
      const output = runCommand(trimmed, ctx);
      if (trimmed) {
        historyRef.current = nextHistory;
        setHistory(nextHistory);
      }
      setCursor(null);
      setInput('');
      if (cleared) setEntries([]);
      else push({ input: trimmed, output });
    },
    [push, leaveFull],
  );

  // Type the first command out, the way someone at the keyboard would.
  useEffect(() => {
    if (introOver.current) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const finish = () => {
      if (introOver.current) return;
      introOver.current = true;
      run(INTRO);
    };
    const step = () => {
      if (introOver.current) return;
      i += 1;
      setInput(INTRO.slice(0, i));
      if (i < INTRO.length) timer = setTimeout(step, 45 + Math.random() * 55);
      else timer = setTimeout(finish, 350);
    };
    timer = setTimeout(reduce ? finish : step, reduce ? 0 : 700);
    return () => clearTimeout(timer);
  }, [run]);

  // Keep the newest output in view, inside the terminal only (never scroll the page).
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  // Commands run from buttons elsewhere on the page.
  useEffect(() => {
    const onRun = (e: Event) => {
      const line = (e as CustomEvent<string>).detail;
      stopIntro();
      enterFull();
      run(line);
    };
    window.addEventListener(RUN_EVENT, onRun);
    return () => window.removeEventListener(RUN_EVENT, onRun);
  }, [run, enterFull]);

  // While full screen: the page behind stays put, Esc closes, and the caret stays in the prompt.
  useEffect(() => {
    if (!full) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus({ preventScroll: true });
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        leaveFull();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [full, leaveFull]);

  // Keep the newest output in view after the size changes.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [full]);

  // "/" focuses the terminal, as in many developer tools.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      e.preventDefault();
      stopIntro();
      enterFull();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enterFull]);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    stopIntro();
    // Typing again after closing reopens full screen.
    if (e.key !== 'Escape' && !e.metaKey && !e.ctrlKey) enterFull();
    if (e.key === 'Enter') {
      e.preventDefault();
      run(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cursor === null) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setInput('');
      } else {
        setCursor(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const value = input.trimStart();
      const typed = value.startsWith('tm ') ? `tommcclean ${value.slice(3)}` : value;
      const pool =
        typed.startsWith('tommcclean') || 'tommcclean'.startsWith(typed)
          ? COMPLETIONS
          : COMPLETIONS.map((c) => c.replace(/^tommcclean /, ''));
      const hits = pool.filter((c) => c.startsWith(typed));
      if (hits.length === 1) setInput(`${hits[0]} `.replace(/\s+$/, ' '));
      else if (hits.length > 1) {
        const prefix = commonPrefix(hits);
        if (prefix.length > typed.length) setInput(prefix);
        else
          push({
            input: input,
            output: (
              <div className="flex flex-wrap gap-x-5 text-muted">
                {hits.map((h) => (
                  <span key={h}>{h.replace(/^tommcclean /, '')}</span>
                ))}
              </div>
            ),
          });
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    } else if (e.key === 'c' && e.ctrlKey) {
      e.preventDefault();
      push({ input: `${input}^C`, output: null });
      setInput('');
    }
  };

  const dot = 'grid h-3 w-3 place-items-center rounded-full text-[9px] leading-none text-black/70 transition-transform';
  const shell = (
    <div
      ref={shellRef}
      role={full ? 'dialog' : undefined}
      aria-modal={full || undefined}
      aria-label={full ? 'Terminal' : undefined}
      className={`flex flex-col overflow-hidden border-line ${
        full
          ? 'term-full bg-panel fixed inset-0 z-50 h-dvh sm:inset-4 sm:h-auto sm:rounded-2xl sm:border 2xl:inset-8'
          : 'relative h-full rounded-2xl border bg-panel/95 backdrop-blur shadow-[0_40px_120px_-20px_rgba(16,185,129,0.18)]'
      }`}
    >
      <div className="group/bar flex items-center gap-2 border-b border-line bg-panel-2 px-4 py-3">
        {full ? (
          <button
            type="button"
            onClick={leaveFull}
            aria-label="Close full screen"
            className={`${dot} bg-[#f43f5e] hover:scale-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-term`}
          >
            <span aria-hidden className="opacity-0 group-hover/bar:opacity-100">
              ×
            </span>
          </button>
        ) : (
          <span className={`${dot} bg-[#f43f5e]`} />
        )}
        <span className={`${dot} bg-[#f59e0b]`} />
        <button
          type="button"
          onClick={() => {
            stopIntro();
            if (!leaveFull()) enterFull();
          }}
          aria-label={full ? 'Exit full screen' : 'Open full screen'}
          className={`${dot} bg-[#10b981] hover:scale-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-term`}
        >
          <span aria-hidden className="opacity-0 group-hover/bar:opacity-100">
            {full ? '−' : '+'}
          </span>
        </button>
        <span className="ml-3 truncate text-xs text-muted">thomas@bristol: ~/tommcclean.me</span>
        {full ? (
          <button
            type="button"
            onClick={leaveFull}
            className="ml-auto flex min-h-9 shrink-0 items-center gap-2 rounded-lg border border-line px-3 text-xs text-muted transition-colors hover:border-term hover:text-white"
          >
            <kbd className="hidden font-mono sm:inline">esc</kbd>
            <span>close</span>
            <span aria-hidden>×</span>
          </button>
        ) : (
          <span className="ml-auto hidden text-xs text-muted sm:inline">press / to type</span>
        )}
      </div>

      {/* A click anywhere in the output puts the caret in the prompt; the input itself stays the real control. */}
      <div
        ref={scrollRef}
        className="term-scroll flex-1 overflow-y-auto px-4 py-4 text-[0.9rem] leading-relaxed sm:px-6"
        onMouseUp={() => {
          if (window.getSelection()?.toString()) return;
          inputRef.current?.focus({ preventScroll: true });
          enterFull();
        }}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        <div className="mb-4 text-muted">
          Welcome to tommcclean.me. Type <span className="text-term">tommcclean --help</span>, or tap a command below.
        </div>
        {entries.map((entry) => (
          <div key={entry.id} className="term-line mb-4">
            {entry.input !== undefined && (
              <div className="flex flex-wrap break-all">
                <Prompt />
                <span className="text-white">{entry.input}</span>
              </div>
            )}
            {entry.output && <div className="mt-1 break-words">{entry.output}</div>}
          </div>
        ))}
        <label className="flex items-center break-all">
          <Prompt />
          <span className="sr-only">Command</span>
          <span className="relative flex-1">
            <input
              ref={inputRef}
              value={input}
              // The page never focuses the prompt by itself, so a focus here is the visitor choosing to type.
              onClick={enterFull}
            onFocus={() => {
                stopIntro();
                enterFull();
              }}
              onChange={(e) => {
                stopIntro();
                setInput(e.target.value);
              }}
              onKeyDown={onKeyDown}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              className="peer w-full bg-transparent text-[16px] text-white caret-term outline-none sm:text-[0.9rem]"
              aria-label="Type a command"
            />
          </span>
        </label>
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-line bg-panel-2 px-3 py-3">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              stopIntro();
              enterFull();
              run(s);
            }}
            className="min-h-11 shrink-0 rounded-lg border border-line px-3 text-xs text-term-soft transition-colors hover:border-term hover:text-white focus-visible:outline-2 focus-visible:outline-term"
          >
            {s.replace('tommcclean ', '')}
          </button>
        ))}
      </div>
    </div>
  );
  // The frame keeps the terminal's place in the hero. Full screen, the terminal moves to <body>, because the
  // hero's entrance animation leaves a transform that would otherwise pin a fixed element inside it.
  return (
    <div className="h-[30rem] sm:h-[34rem] 2xl:h-[38rem]">{full ? createPortal(shell, document.body) : shell}</div>
  );
}

/** A button elsewhere on the page that runs `command` in the hero terminal. */
export function RunInTerminal({ command, className = '' }: { command: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(RUN_EVENT, { detail: command }))}
      className={`group inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 text-left text-sm text-muted transition-colors hover:border-term hover:text-white ${className}`}
    >
      <span className="text-term">$</span>
      <span>{command}</span>
      <span aria-hidden className="text-term opacity-0 transition-opacity group-hover:opacity-100">
        ↵
      </span>
    </button>
  );
}
