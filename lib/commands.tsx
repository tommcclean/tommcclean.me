import type { ReactNode } from 'react';
import StackJson from '@/components/StackJson';
import { apps, books, career, education, links, profile, projects } from './content';

// The terminal's commands. `tommcclean <command>` is the real form; the bare command works too, so
// visitors who skip the prefix are not punished for it.

export type CommandContext = {
  goto: (section: string) => boolean;
  open: (url: string) => void;
  clear: () => void;
  /** Leaves full screen; false when the terminal was not full screen. */
  exit: () => boolean;
  history: string[];
};

export type CommandResult = ReactNode | null;

type Command = {
  name: string;
  args?: string;
  summary: string;
  run: (args: string[], ctx: CommandContext) => CommandResult;
};

export const SECTIONS = ['top', 'apps', 'projects', 'career', 'readme', 'contact'] as const;

const VERSION = '2026.12.0';

function Link({ href, children, color }: { href: string; children: ReactNode; color?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-line underline-offset-4 hover:decoration-current"
      style={color ? { color } : undefined}
    >
      {children}
    </a>
  );
}

const Muted = ({ children }: { children: ReactNode }) => <span className="text-muted">{children}</span>;

function Rows({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
      {rows.map(([a, b], i) => (
        <div key={i} className="contents">
          <div className="text-fg">{a}</div>
          <div className="mb-2 text-muted sm:mb-0">{b}</div>
        </div>
      ))}
    </div>
  );
}

function findOpenTarget(query: string): { label: string; url: string } | null {
  const q = query.toLowerCase().replace(/^live/, '').replace(/\.app$/, '');
  const app = apps.find((a) => a.id === query.toLowerCase() || a.name === q);
  if (app) return { label: `${app.prefix}${app.name}.app`, url: app.url };
  const project = projects.find((p) => p.id === query.toLowerCase() || p.id.startsWith(query.toLowerCase()));
  if (project) return { label: project.title, url: project.url };
  if (q === 'linkedin') return { label: 'LinkedIn', url: links.linkedin };
  if (q === 'github') return { label: 'GitHub', url: links.github };
  return null;
}

const commands: Command[] = [
  {
    name: 'hello-world',
    summary: 'Say hello',
    run: () => (
      <div className="space-y-2">
        <div className="text-lg font-bold text-white">Hello, world. I&apos;m Thomas.</div>
        <div>
          Manager, engineer and maker, based in {profile.location}. {profile.now}
        </div>
        <div>
          <Muted>Try</Muted> <span className="text-term">tommcclean apps</span> <Muted>or</Muted>{' '}
          <span className="text-term">tommcclean --help</span>
        </div>
      </div>
    ),
  },
  {
    name: 'whoami',
    summary: 'Who I am and what I do',
    run: () => (
      <div className="space-y-2">
        <div className="font-bold text-white">
          {profile.name} <Muted>|</Muted> {profile.role}
        </div>
        <div>{profile.intro}</div>
        <div className="text-muted">{profile.principles}</div>
      </div>
    ),
  },
  {
    name: 'apps',
    summary: 'The liveworkspace suite',
    run: () => (
      <div className="space-y-2">
        <Muted>total {apps.length}, one account across all of them</Muted>
        <Rows
          rows={apps.map((a) => [
            <Link key={a.id} href={a.url}>
              <span style={{ color: a.color }}>{a.prefix}</span>
              {a.name}
            </Link>,
            a.pitch,
          ])}
        />
        <div>
          <Muted>Open one:</Muted> <span className="text-term">tommcclean open diagram</span>
        </div>
      </div>
    ),
  },
  {
    name: 'projects',
    summary: 'Other things I have shipped',
    run: () => (
      <Rows
        rows={projects.map((p) => [
          <Link key={p.id} href={p.url}>
            {p.title}
          </Link>,
          p.description,
        ])}
      />
    ),
  },
  {
    name: 'open',
    args: '<name>',
    summary: 'Open an app, a project, linkedin or github',
    run: ([target], ctx) => {
      if (!target) {
        return (
          <div>
            <Muted>usage:</Muted> tommcclean open &lt;name&gt;{' '}
            <Muted>(diagram, planner, documents, design, huddle, knowledge, workspace, battleblox, flip7, buzzed, linkedin, github…)</Muted>
          </div>
        );
      }
      const hit = findOpenTarget(target);
      if (!hit) return <div className="text-rose">open: nothing called &quot;{target}&quot;. Try tommcclean apps.</div>;
      ctx.open(hit.url);
      return (
        <div>
          Opening <Link href={hit.url}>{hit.label}</Link> in a new tab<span className="text-term"> ✓</span>
        </div>
      );
    },
  },
  {
    name: 'career',
    summary: 'git log of my career',
    run: () => (
      <div className="space-y-3">
        {career.map((c) => (
          <div key={c.ref + c.role}>
            <span className="text-amber">{c.ref === 'HEAD' ? 'HEAD -> now' : c.ref}</span>{' '}
            <span className="font-bold text-white">
              {c.role}, {c.company}
            </span>
            <div className="text-muted">{c.summary}</div>
          </div>
        ))}
      </div>
    ),
  },
  {
    name: 'stack',
    summary: 'What I build with',
    run: () => <StackJson />,
  },
  {
    name: 'books',
    summary: 'Books that shaped how I lead',
    run: () => <Rows rows={books.map((b) => [b.title, b.author])} />,
  },
  {
    name: 'education',
    summary: 'Degrees and courses',
    run: () => <Rows rows={education.map((e) => [e.title, `${e.issuer}, ${e.year}`])} />,
  },
  {
    name: 'contact',
    summary: 'How to reach me',
    run: () => (
      <div className="space-y-1">
        <div>Open to opportunities, collaboration, or just talking tech.</div>
        <Rows
          rows={[
            [<Muted key="l">linkedin</Muted>, <Link key="ll" href={links.linkedin}>linkedin.com/in/tommccleanuk</Link>],
            [<Muted key="g">github</Muted>, <Link key="gl" href={links.github}>github.com/tommcclean</Link>],
          ]}
        />
      </div>
    ),
  },
  {
    name: 'goto',
    args: '<section>',
    summary: `Scroll the page (${SECTIONS.join(', ')})`,
    run: ([section], ctx) => {
      if (section && ctx.goto(section.toLowerCase())) return <Muted>Scrolling to {section}…</Muted>;
      return (
        <div>
          <Muted>usage:</Muted> tommcclean goto &lt;{SECTIONS.join('|')}&gt;
        </div>
      );
    },
  },
  {
    name: 'offline',
    summary: 'When I am away from the keyboard',
    run: () => <div>{profile.offline}</div>,
  },
];

const byName = new Map(commands.map((c) => [c.name, c]));

function Help() {
  return (
    <div className="space-y-3">
      <div>
        <span className="font-bold text-white">tommcclean</span> <Muted>v{VERSION}, the CLI for this website</Muted>
      </div>
      <div>
        <Muted>usage:</Muted> tommcclean &lt;command&gt; [args]
      </div>
      <Rows
        rows={[
          ...commands.map(
            (c) =>
              [
                <span key={c.name} className="text-term">
                  {c.name}
                  {c.args ? <span className="text-muted"> {c.args}</span> : null}
                </span>,
                c.summary,
              ] as [ReactNode, ReactNode],
          ),
          [<span key="v" className="text-term">--version</span>, 'Print the version'],
        ]}
      />
      <div className="text-muted">
        Shell: clear, history, ls, cd, echo, date. Keys: Tab completes, ↑ ↓ walk history, Ctrl+L clears, / focuses.
      </div>
    </div>
  );
}

/** Every full command line Tab can complete to. */
export const COMPLETIONS = [
  ...commands.map((c) => `tommcclean ${c.name}`),
  'tommcclean --help',
  'tommcclean --version',
  ...apps.map((a) => `tommcclean open ${a.name}`),
  'tommcclean open battleblox',
  'tommcclean open flip7',
  'tommcclean open buzzed',
  'tommcclean open linkedin',
  'tommcclean open github',
  ...SECTIONS.map((s) => `tommcclean goto ${s}`),
  'clear',
  'exit',
  'history',
];

export function runCommand(line: string, ctx: CommandContext): CommandResult {
  const tokens = line.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return null;
  const [head, ...rest] = tokens;
  const lower = head.toLowerCase();

  if (lower === 'tommcclean' || lower === 'tm') {
    const [sub, ...args] = rest;
    if (!sub || sub === '--help' || sub === '-h' || sub === 'help') return <Help />;
    if (sub === '--version' || sub === '-v') return <div>tommcclean {VERSION}</div>;
    const cmd = byName.get(sub.toLowerCase());
    if (cmd) return cmd.run(args, ctx);
    return (
      <div>
        <span className="text-rose">tommcclean: &apos;{sub}&apos; is not a command.</span>{' '}
        <Muted>See tommcclean --help.</Muted>
      </div>
    );
  }

  const bare = byName.get(lower);
  if (bare) return bare.run(rest, ctx);

  switch (lower) {
    case 'help':
    case '--help':
      return <Help />;
    case 'clear':
    case 'cls':
      ctx.clear();
      return null;
    case 'history':
      return (
        <ol className="list-none">
          {ctx.history.map((h, i) => (
            <li key={i}>
              <Muted>{String(i + 1).padStart(3, ' ')}</Muted> {h}
            </li>
          ))}
        </ol>
      );
    case 'ls':
      return (
        <div className="flex flex-wrap gap-x-6">
          {SECTIONS.filter((s) => s !== 'top').map((s) => (
            <span key={s} className="font-bold text-sky">
              {s}/
            </span>
          ))}
          <span>README.md</span>
        </div>
      );
    case 'cd':
      if (!rest[0] || rest[0] === '~' || rest[0] === '/') {
        ctx.goto('top');
        return null;
      }
      return ctx.goto(rest[0].replace(/\/$/, '').toLowerCase()) ? null : (
        <div className="text-rose">cd: no such directory: {rest[0]}</div>
      );
    case 'cat':
      if (rest[0]?.toLowerCase() === 'readme.md') return byName.get('whoami')!.run([], ctx);
      return <div className="text-rose">cat: {rest[0] ?? ''}: No such file. Try cat README.md</div>;
    case 'pwd':
      return <div>/home/thomas/tommcclean.me</div>;
    case 'echo':
      return <div>{rest.join(' ')}</div>;
    case 'date':
      return <div>{new Date().toString()}</div>;
    case 'sudo':
      if (rest.join(' ').toLowerCase().includes('hire')) {
        ctx.open(links.linkedin);
        return <div className="text-term">Permission granted. Opening LinkedIn…</div>;
      }
      return <div className="text-rose">thomas is not in the sudoers file. This incident will be reported.</div>;
    case 'exit':
    case 'logout':
      if (ctx.exit()) return null;
      return <div>There is no escape. Try tommcclean contact instead.</div>;
    case 'rm':
      return <div className="text-rose">Nice try.</div>;
    case 'vim':
    case 'nano':
    case 'emacs':
      return <div>I&apos;ll spare you the editor wars. Try tommcclean stack.</div>;
    default:
      return (
        <div>
          <span className="text-rose">command not found: {head}</span> <Muted>Try tommcclean --help.</Muted>
        </div>
      );
  }
}

/** The longest start every candidate shares, for Tab completion. */
export function commonPrefix(values: string[]): string {
  if (values.length === 0) return '';
  let prefix = values[0];
  for (const v of values.slice(1)) {
    while (!v.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  return prefix;
}
