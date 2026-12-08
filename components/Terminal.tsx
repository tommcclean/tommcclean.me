'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { COMPLETIONS, commonPrefix, runCommand, SECTIONS, type CommandContext } from '@/lib/commands';

type Entry = { id: number; input?: string; output: ReactNode };

const INTRO = 'tommcclean hello-world';
const SUGGESTIONS = ['tommcclean --help', 'tommcclean apps', 'tommcclean career', 'tommcclean projects', 'tommcclean contact'];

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
        open: (url) => window.open(url, '_blank', 'noopener,noreferrer'),
        goto: (section) => {
          if (!(SECTIONS as readonly string[]).includes(section)) return false;
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (section === 'top') window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
          else document.getElementById(section)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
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
    [push],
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
      shellRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      run(line);
    };
    window.addEventListener(RUN_EVENT, onRun);
    return () => window.removeEventListener(RUN_EVENT, onRun);
  }, [run]);

  // "/" focuses the terminal, as in many developer tools.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      e.preventDefault();
      inputRef.current?.focus({ preventScroll: true });
      shellRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    stopIntro();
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
      const pool = typed.startsWith('tommcclean') || 'tommcclean'.startsWith(typed)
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

  return (
    <div
      ref={shellRef}
      className="relative flex h-[30rem] flex-col overflow-hidden rounded-2xl border border-line bg-panel/95 shadow-[0_40px_120px_-20px_rgba(16,185,129,0.18)] backdrop-blur sm:h-[34rem] 2xl:h-[38rem]"
    >
      <div className="flex items-center gap-2 border-b border-line bg-panel-2 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#f43f5e]" />
        <span className="h-3 w-3 rounded-full bg-[#f59e0b]" />
        <span className="h-3 w-3 rounded-full bg-[#10b981]" />
        <span className="ml-3 truncate text-xs text-muted">thomas@bristol: ~/tommcclean.me</span>
        <span className="ml-auto hidden text-xs text-muted sm:inline">press / to type</span>
      </div>

      {/* A click anywhere in the output puts the caret in the prompt; the input itself stays the real control. */}
      <div
        ref={scrollRef}
        className="term-scroll flex-1 overflow-y-auto px-4 py-4 text-[0.9rem] leading-relaxed sm:px-6"
        onMouseUp={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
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
