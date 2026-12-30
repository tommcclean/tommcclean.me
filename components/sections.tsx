import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import AppArt from '@/components/AppArt';
import StackJson from '@/components/StackJson';
import Terminal, { RunInTerminal } from '@/components/Terminal';
import { apps, books, career, education, links, profile, projects, yearsInTech } from '@/lib/content';

export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[96rem] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>
);

const NAV = ['apps', 'projects', 'career', 'readme', 'contact'];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-ink/80 backdrop-blur-md">
      <Container className="flex items-center justify-between gap-4 py-3">
        <a href="#top" className="shrink-0 font-bold text-term">
          ~/tommcclean<span className="text-muted">.me</span>
        </a>
        <nav aria-label="Sections" className="no-scrollbar -mr-2 flex overflow-x-auto text-sm [mask-image:linear-gradient(to_right,transparent,#000_1rem,#000_calc(100%-1.5rem),transparent)] sm:[mask-image:none]">
          {NAV.map((id) => (
            <a key={id} href={`#${id}`} className="shrink-0 px-2 py-3 text-muted transition-colors hover:text-white sm:px-3">
              ./{id}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  );
}

const ExternalIcon = () => (
  <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export function Hero() {
  return (
    <section id="top" className="relative">
      <Container className="grid items-center gap-12 pt-12 pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 lg:pt-24 lg:pb-28">
        <div className="rise min-w-0">
          <p className="text-muted">
            <span className="text-term">$</span> whoami
          </p>
          <h1 className="mt-4 text-[clamp(3rem,14.5vw,6.5rem)] leading-[0.92] font-extrabold tracking-[-0.06em] text-white lg:text-[clamp(4rem,5.6vw,8.5rem)]">
            <span className="block">Manager.</span>
            <span className="block">Engineer.</span>
            <span className="block text-term">
              Maker.<span className="cursor-block !h-[0.72em] !w-[0.42em] !align-baseline" aria-hidden />
            </span>
          </h1>
          <p className="mt-8 max-w-[36rem] text-lg leading-relaxed text-fg">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Image
              src={profile.avatar}
              alt="Thomas McClean"
              width={112}
              height={112}
              priority
              className="h-14 w-14 rounded-xl border border-line object-cover"
            />
            <div className="text-sm">
              <div className="font-bold text-white">{profile.name}</div>
              <div className="text-muted">
                {profile.role}, {profile.location}
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-bold">
            <a href="#apps" className="inline-flex min-h-12 items-center rounded-lg bg-term px-5 text-[#052e16] transition hover:bg-[#6ee7b7]">
              ./see-the-apps
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-line px-5 text-term-soft transition hover:border-term">
              linkedin <ExternalIcon />
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-line px-5 text-term-soft transition hover:border-term">
              github <ExternalIcon />
            </a>
          </div>
        </div>
        <div className="rise min-w-0 [animation-delay:150ms]">
          <Terminal />
        </div>
      </Container>
    </section>
  );
}

export function Stats() {
  const stats = [
    [`${yearsInTech}`, 'years shipping for the web'],
    ['8', 'engineers in my team at JET'],
    [String(apps.length - 1), 'apps in liveworkspace'],
    ['1', 'account across all of them'],
  ];
  return (
    <section aria-label="At a glance" className="border-y border-line/70 bg-panel/60">
      <Container className="grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="border-l border-line pl-5">
            <div className="text-4xl font-extrabold tracking-tight text-white lg:text-5xl">{value}</div>
            <div className="mt-1 text-sm text-muted">{label}</div>
          </div>
        ))}
      </Container>
    </section>
  );
}

function SectionHead({ id, shell, title, intro, command }: { id: string; shell: string; title: string; intro?: string; command: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-[48rem]">
        <p className="text-muted">
          <span className="text-term">$</span> {shell}
        </p>
        <h2 id={`${id}-title`} className="mt-3 text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.04em] text-white">
          {title}
        </h2>
        {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
      <RunInTerminal command={command} />
    </div>
  );
}

function AppLogo({ app, size = 'md' }: { app: (typeof apps)[number]; size?: 'md' | 'lg' }) {
  const px = size === 'lg' ? 56 : 36;
  return (
    <Image
      src={`/logos/${app.id}.svg`}
      alt={`${app.prefix}${app.name} logo`}
      width={px}
      height={px}
      unoptimized
      className={`shrink-0 ${size === 'lg' ? 'h-14 w-14' : 'h-9 w-9'} transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110`}
    />
  );
}

export function Apps() {
  const [platform, ...products] = apps;
  return (
    <section id="apps" aria-labelledby="apps-title" className="py-24 lg:py-32">
      <Container>
        <SectionHead
          id="apps"
          shell="ls -l ~/liveworkspace"
          title="liveworkspace: tools for working together, live."
          intro="Six real-time apps on one account. Link a diagram into a plan, a plan into a doc, a doc into your knowledgebase. Private by design, served from the edge."
          command="tommcclean apps"
        />

        <a
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-12 grid overflow-hidden rounded-2xl border border-line bg-panel transition hover:border-[#94a3b8] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
        >
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-4">
              <AppLogo app={platform} size="lg" />
              <div>
                <div className="text-xs text-muted">drwxr-xr-x</div>
                <div className="text-2xl font-extrabold text-white sm:text-3xl">
                  <span style={{ color: platform.color }}>{platform.prefix}</span>
                  {platform.name}
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-[32rem] text-lg leading-relaxed text-fg">{platform.pitch}</p>
            <p className="mt-2 max-w-[32rem] leading-relaxed text-muted">{platform.detail}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-term-soft group-hover:text-white">
              liveworkspace.app <ExternalIcon />
            </span>
          </div>
          <div className="aspect-[16/9] border-t border-line bg-panel-2/60 p-4 md:aspect-auto md:border-t-0 md:border-l">
            <AppArt app={platform.id} color={platform.color} />
          </div>
        </a>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((app) => (
            <a
              key={app.id}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ '--c': app.color } as CSSProperties}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-[var(--c)]"
            >
              <div className="relative aspect-[16/9] border-b border-line bg-panel-2/60 p-3">
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `radial-gradient(60% 70% at 50% 40%, ${app.color}22, transparent 70%)` }}
                />
                <AppArt app={app.id} color={app.color} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3">
                  <AppLogo app={app} />
                  <div className="text-xl font-extrabold text-white sm:text-2xl">
                    <span style={{ color: app.color }}>{app.prefix}</span>
                    {app.name}
                  </div>
                  <span className="ml-auto text-muted transition-colors group-hover:text-[var(--c)]">
                    <ExternalIcon />
                  </span>
                </div>
                <p className="mt-3 font-bold leading-snug text-fg">{app.pitch}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{app.detail}</p>
                <div className="mt-5 text-sm" style={{ color: app.color }}>
                  {app.url.replace('https://www.', '')}
                </div>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 lg:py-32">
      <Container>
        <SectionHead
          id="projects"
          shell="ls ~/side-projects"
          title="Other things I've shipped."
          intro="Each one started as something I wanted to exist, and turned into something other people use too."
          command="tommcclean projects"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-term md:last:odd:col-span-2 md:last:odd:flex-row"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-panel-2 md:group-last:group-odd:w-1/2 md:group-last:group-odd:border-r md:group-last:group-odd:border-b-0">
                <Image
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  fill
                  sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top-left transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="text-lg font-bold text-white">{p.id}/</div>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-2 text-xs">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-md bg-panel-2 px-2 py-1 text-term-soft">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Career() {
  return (
    <section id="career" aria-labelledby="career-title" className="py-24 lg:py-32">
      <Container>
        <SectionHead
          id="career"
          shell="git log --career --oneline"
          title={`${yearsInTech} years of building for the web.`}
          command="tommcclean career"
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <ol className="relative space-y-10 border-l-2 border-line pl-6 sm:pl-8">
            {career.map((c) => (
              <li key={c.ref + c.role} className="relative">
                <span
                  aria-hidden
                  className={`absolute top-1.5 -left-[calc(1.5rem+7px)] h-3 w-3 rounded-full sm:-left-[calc(2rem+7px)] ${c.ref === 'HEAD' ? 'bg-term shadow-[0_0_0_6px_rgba(52,211,153,0.15)]' : 'bg-line'}`}
                />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-sm text-amber">{c.ref === 'HEAD' ? 'HEAD -> now' : c.ref}</span>
                  <span className="text-sm text-muted">{c.years}</span>
                </div>
                <h3 className="mt-1 text-xl font-bold text-white">
                  {c.role}, {c.company}
                </h3>
                <p className="mt-2 max-w-[44rem] leading-relaxed text-muted">{c.summary}</p>
              </li>
            ))}
            <li className="relative">
              <span aria-hidden className="absolute top-1.5 -left-[calc(1.5rem+7px)] h-3 w-3 rounded-full bg-line sm:-left-[calc(2rem+7px)]" />
              <span className="text-sm text-amber">init</span>
              <h3 className="mt-1 text-xl font-bold text-white">BSc (Hons) Computer Science, University of Worcester</h3>
            </li>
          </ol>
          <aside className="h-fit rounded-2xl border border-line bg-panel p-6">
            <div className="text-sm text-muted">education.md</div>
            <ul className="mt-4 space-y-4">
              {education.map((e) => (
                <li key={e.title}>
                  <div className="font-bold text-white">{e.title}</div>
                  <div className="text-sm text-muted">
                    {e.issuer}, {e.year}
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </section>
  );
}

export function Readme() {
  return (
    <section id="readme" aria-labelledby="readme-title" className="py-24 lg:py-32">
      <Container>
        <SectionHead id="readme" shell="cat README.md" title="A bit more about me." command="tommcclean whoami" />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-panel p-6">
            <div className="text-sm text-muted">principles.md</div>
            <p className="mt-4 leading-relaxed">{profile.principles}</p>
          </div>
          <div className="rounded-2xl border border-line bg-panel p-6">
            <div className="text-sm text-muted">stack.json</div>
            <div className="mt-4">
              <StackJson />
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-panel p-6">
            <div className="text-sm text-muted">bookshelf.md</div>
            <ul className="mt-4 space-y-3">
              {books.map((b) => (
                <li key={b.title}>
                  <div className="text-white">{b.title}</div>
                  <div className="text-sm text-muted">{b.author}</div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-panel p-6">
            <div className="text-sm text-muted">.offline</div>
            <p className="mt-4 leading-relaxed">{profile.offline}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 lg:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-term/60 bg-term/[0.04] px-6 py-14 sm:px-12 lg:py-20">
          <span aria-hidden className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-term/20 blur-3xl" />
          <p className="text-muted">
            <span className="text-term">$</span> ./say-hello.sh
          </p>
          <h2 id="contact-title" className="mt-4 max-w-[56rem] text-[clamp(2.25rem,6vw,5rem)] leading-[1] font-extrabold tracking-[-0.05em] text-white">
            Open to opportunities, collaboration and tech chat.
          </h2>
          <div className="mt-10 flex flex-wrap gap-3 text-sm font-bold">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-term px-6 text-[#052e16] transition hover:bg-[#6ee7b7]">
              linkedin <ExternalIcon />
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-term/60 px-6 text-term-soft transition hover:border-term">
              github <ExternalIcon />
            </a>
            <RunInTerminal command="sudo hire-me" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line/70">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
        <span>exit 0. {profile.name}, {profile.location}.</span>
        <div className="flex h-2 w-40 overflow-hidden rounded-full" aria-hidden>
          {apps.slice(1).map((a) => (
            <span key={a.id} className="flex-1" style={{ background: a.color }} />
          ))}
        </div>
      </Container>
    </footer>
  );
}
