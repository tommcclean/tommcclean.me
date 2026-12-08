import type { ReactNode } from 'react';

// One small illustration per liveworkspace app, drawn in the site's terminal style (dark panels, hairlines, the
// app's own colour) so a visitor sees at a glance what each app is for. Each is a 320×180 scene.

const LINE = '#27302a';
const PANEL = '#0f1410';
const PANEL_2 = '#161d17';
const MUTED = '#3a453d';

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={label} className="app-art block h-full w-full">
      {children}
    </svg>
  );
}

function Cursor({ x, y, color, name, className = '' }: { x: number; y: number; color: string; name: string; className?: string }) {
  return (
    <g className={className} transform={`translate(${x} ${y})`}>
      <path d="M0 0l5.5 15 2.2-6.2L14 6.6z" fill={color} stroke="#0c0f0c" strokeWidth="1" />
      <rect x="10" y="14" width={name.length * 6 + 10} height="13" rx="3" fill={color} />
      <text x="15" y="23.5" fontSize="8" fontFamily="var(--font-mono)" fill="#0c0f0c" fontWeight="700">
        {name}
      </text>
    </g>
  );
}

function Diagram({ c }: { c: string }) {
  return (
    <Frame label="A diagram of connected boxes, edited by two people at once">
      <defs>
        <marker id="dg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0l10 5-10 5z" fill={c} />
        </marker>
      </defs>
      <g fill={PANEL_2} stroke={LINE} strokeWidth="1.5">
        <rect x="28" y="32" width="78" height="36" rx="6" stroke={c} />
        <rect x="200" y="22" width="86" height="36" rx="6" />
        <rect x="200" y="112" width="86" height="36" rx="18" />
        <path d="M67 112l26 18-26 18-26-18z" />
      </g>
      <g stroke={c} strokeWidth="1.5" fill="none" markerEnd="url(#dg-arrow)">
        <path d="M106 50h90" className="dash-flow" strokeDasharray="5 4" />
        <path d="M67 68v40" />
        <path d="M95 130h101" className="dash-flow" strokeDasharray="5 4" />
      </g>
      <g fill={MUTED}>
        <rect x="40" y="46" width="44" height="6" rx="3" fill={c} opacity=".8" />
        <rect x="214" y="36" width="56" height="6" rx="3" />
        <rect x="218" y="126" width="48" height="6" rx="3" />
      </g>
      <Cursor x={236} y={64} color={c} name="you" className="float-a" />
      <Cursor x={118} y={138} color="#fbbf24" name="sam" className="float-b" />
    </Frame>
  );
}

function Planner({ c }: { c: string }) {
  const cols = [
    { x: 20, cards: [22, 30, 18] },
    { x: 118, cards: [26, 20] },
    { x: 216, cards: [30] },
  ];
  return (
    <Frame label="A board of cards moving across To Do, Doing and Done">
      {cols.map((col, i) => (
        <g key={col.x}>
          <rect x={col.x} y="18" width="84" height="146" rx="8" fill={PANEL_2} stroke={LINE} />
          <rect x={col.x + 10} y="28" width={[30, 26, 24][i]} height="6" rx="3" fill={i === 2 ? c : MUTED} />
          {col.cards.map((h, j) => {
            const y = 44 + col.cards.slice(0, j).reduce((a, b) => a + b + 18, 0);
            return (
              <g key={j}>
                <rect x={col.x + 8} y={y} width="68" height={h + 10} rx="5" fill={PANEL} stroke={LINE} />
                <rect x={col.x + 14} y={y + 7} width="40" height="4" rx="2" fill={MUTED} />
                {h > 20 && <rect x={col.x + 14} y={y + 15} width="28" height="4" rx="2" fill={MUTED} />}
              </g>
            );
          })}
        </g>
      ))}
      <g className="slide-card">
        <rect x="120" y="98" width="68" height="36" rx="5" fill={PANEL} stroke={c} strokeWidth="1.5" />
        <rect x="126" y="106" width="38" height="4" rx="2" fill={c} />
        <rect x="126" y="114" width="24" height="4" rx="2" fill={MUTED} />
        <circle cx="178" cy="124" r="5" fill={c} opacity=".85" />
      </g>
    </Frame>
  );
}

function Documents({ c }: { c: string }) {
  return (
    <Frame label="An article beside a slide with a chart, written together">
      <rect x="22" y="18" width="128" height="146" rx="8" fill={PANEL_2} stroke={LINE} />
      <rect x="36" y="32" width="78" height="9" rx="4" fill={c} />
      {[52, 62, 72, 82].map((y, i) => (
        <rect key={y} x="36" y={y} width={[96, 88, 100, 60][i]} height="5" rx="2.5" fill={MUTED} />
      ))}
      <rect x="36" y="98" width="100" height="5" rx="2.5" fill={MUTED} />
      <rect x="36" y="108" width="72" height="5" rx="2.5" fill={MUTED} />
      <rect x="110" y="106" width="1.5" height="10" fill={c} className="caret" />
      <rect x="36" y="126" width="100" height="26" rx="4" fill={PANEL} stroke={LINE} />
      <rect x="44" y="134" width="56" height="4" rx="2" fill={MUTED} />
      <rect x="44" y="142" width="40" height="4" rx="2" fill={MUTED} />
      <rect x="168" y="36" width="132" height="92" rx="8" fill={PANEL_2} stroke={c} strokeWidth="1.5" />
      <rect x="180" y="48" width="64" height="7" rx="3.5" fill="#e5e7eb" opacity=".85" />
      {[30, 46, 24, 58].map((h, i) => (
        <rect key={i} x={186 + i * 26} y={118 - h} width="16" height={h} rx="2" fill={i === 3 ? c : MUTED} className="grow-bar" style={{ animationDelay: `${i * 120}ms` }} />
      ))}
      <g fill={MUTED}>
        <rect x="168" y="138" width="38" height="24" rx="4" />
        <rect x="215" y="138" width="38" height="24" rx="4" />
        <rect x="262" y="138" width="38" height="24" rx="4" fill={PANEL_2} stroke={c} />
      </g>
    </Frame>
  );
}

function Design({ c }: { c: string }) {
  return (
    <Frame label="A logo being designed on an artboard, with a 3D cube and a photo">
      <rect x="20" y="18" width="170" height="146" rx="8" fill={PANEL_2} stroke={LINE} />
      <g className="spin-slow" style={{ transformOrigin: '105px 88px' }}>
        <path d="M105 58l30 17v34l-30 17-30-17V75z" fill="none" stroke={c} strokeWidth="2" />
        <path d="M75 75l30 17 30-17M105 92v34" fill="none" stroke={c} strokeWidth="1.5" opacity=".6" />
      </g>
      <rect x="64" y="50" width="82" height="84" fill="none" stroke="#38bdf8" strokeDasharray="3 3" />
      {[
        [64, 50],
        [146, 50],
        [64, 134],
        [146, 134],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 3.5} y={y - 3.5} width="7" height="7" fill="#0c0f0c" stroke="#38bdf8" />
      ))}
      <rect x="62" y="144" width="86" height="6" rx="3" fill={MUTED} />
      <rect x="206" y="18" width="94" height="66" rx="8" fill={PANEL_2} stroke={LINE} />
      <path d="M214 76l22-26 16 18 10-10 30 18z" fill={c} opacity=".5" />
      <circle cx="282" cy="36" r="7" fill="#fbbf24" opacity=".8" />
      <rect x="206" y="96" width="94" height="68" rx="8" fill={PANEL_2} stroke={LINE} />
      <rect x="216" y="106" width="74" height="10" rx="2" fill={MUTED} />
      <rect x="216" y="122" width="34" height="32" rx="2" fill={MUTED} />
      <rect x="256" y="122" width="34" height="14" rx="2" fill={c} opacity=".8" />
      <rect x="256" y="140" width="34" height="14" rx="2" fill={MUTED} />
    </Frame>
  );
}

function Huddle({ c }: { c: string }) {
  const people = [
    { x: 72, y: 82, col: c, talk: true },
    { x: 110, y: 76, col: '#38bdf8' },
    { x: 148, y: 82, col: '#fbbf24' },
    { x: 104, y: 144, col: '#e5e7eb' },
    { x: 234, y: 84, col: '#a78bfa' },
    { x: 266, y: 122, col: '#fb7185' },
  ];
  return (
    <Frame label="A shared Space with avatars gathered in rooms, one of them talking">
      <rect x="20" y="18" width="160" height="146" rx="10" fill={PANEL_2} stroke={c} strokeWidth="1.5" />
      <rect x="196" y="18" width="104" height="146" rx="10" fill={PANEL_2} stroke={LINE} />
      <rect x="32" y="28" width="46" height="6" rx="3" fill={c} />
      <rect x="208" y="28" width="40" height="6" rx="3" fill={MUTED} />
      <rect x="50" y="102" width="120" height="26" rx="13" fill={PANEL} stroke={LINE} />
      {people.map((p, i) => (
        <g key={i}>
          {p.talk && <circle cx={p.x} cy={p.y} r="16" fill="none" stroke={c} strokeWidth="2" className="pulse-ring" />}
          <circle cx={p.x} cy={p.y} r="11" fill={p.col} />
          <circle cx={p.x} cy={p.y - 2} r="4" fill="#0c0f0c" opacity=".35" />
        </g>
      ))}
      <g transform="translate(46 40)">
        <rect width="52" height="16" rx="8" fill={c} />
        <rect x="8" y="6" width="5" height="4" rx="1" fill="#0c0f0c" className="eq eq-1" />
        <rect x="16" y="5" width="5" height="6" rx="1" fill="#0c0f0c" className="eq eq-2" />
        <rect x="24" y="6" width="5" height="4" rx="1" fill="#0c0f0c" className="eq eq-3" />
        <rect x="32" y="4" width="5" height="8" rx="1" fill="#0c0f0c" className="eq eq-1" />
      </g>
    </Frame>
  );
}

function Knowledge({ c }: { c: string }) {
  return (
    <Frame label="A knowledgebase of pages, with an AI answering a question from them">
      <rect x="20" y="18" width="74" height="146" rx="8" fill={PANEL_2} stroke={LINE} />
      {[34, 50, 66, 82, 98, 114].map((y, i) => (
        <g key={y}>
          <rect x={i === 2 || i === 3 ? 40 : 30} y={y} width="4" height="4" rx="1" fill={i === 2 ? c : MUTED} />
          <rect x={i === 2 || i === 3 ? 48 : 38} y={y} width={[40, 34, 30, 26, 44, 36][i]} height="4" rx="2" fill={i === 2 ? c : MUTED} />
        </g>
      ))}
      <rect x="104" y="18" width="196" height="146" rx="8" fill={PANEL_2} stroke={LINE} />
      <rect x="118" y="32" width="96" height="9" rx="4" fill="#e5e7eb" opacity=".85" />
      <rect x="230" y="31" width="56" height="11" rx="5.5" fill="none" stroke={c} />
      <circle cx="238" cy="36.5" r="2.5" fill={c} />
      <rect x="244" y="34.5" width="34" height="4" rx="2" fill={c} opacity=".8" />
      {[52, 62, 72].map((y, i) => (
        <rect key={y} x="118" y={y} width={[168, 150, 120][i]} height="5" rx="2.5" fill={MUTED} />
      ))}
      <g className="float-a">
        <rect x="140" y="92" width="146" height="58" rx="8" fill={PANEL} stroke={c} strokeWidth="1.5" />
        <path d="M156 104l2.2 5 5 2.2-5 2.2-2.2 5-2.2-5-5-2.2 5-2.2z" fill={c} />
        <rect x="170" y="106" width="100" height="5" rx="2.5" fill={MUTED} />
        <rect x="152" y="122" width="120" height="5" rx="2.5" fill={MUTED} />
        <rect x="152" y="132" width="78" height="5" rx="2.5" fill={MUTED} />
      </g>
    </Frame>
  );
}

const SPOKE_COLOURS = ['#38bdf8', '#a78bfa', '#fbbf24', '#fb7185', '#34d399', '#a3e635'];

function Workspace({ c }: { c: string }) {
  const cx = 160;
  const cy = 90;
  const nodes = SPOKE_COLOURS.map((col, i) => {
    const a = (Math.PI * 2 * i) / SPOKE_COLOURS.length - Math.PI / 2;
    return { col, x: cx + Math.cos(a) * 112, y: cy + Math.sin(a) * 62 };
  });
  return (
    <Frame label="One account at the centre, joined to all six apps">
      {nodes.map((n) => (
        <line key={n.col} x1={cx} y1={cy} x2={n.x} y2={n.y} stroke={n.col} strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="4 4" className="dash-flow" />
      ))}
      {nodes.map((n) => (
        <g key={`${n.col}-n`}>
          <rect x={n.x - 18} y={n.y - 13} width="36" height="26" rx="6" fill={PANEL_2} stroke={n.col} strokeWidth="1.5" />
          <rect x={n.x - 10} y={n.y - 4} width="20" height="4" rx="2" fill={n.col} opacity=".8" />
          <rect x={n.x - 10} y={n.y + 3} width="13" height="3" rx="1.5" fill={MUTED} />
        </g>
      ))}
      <circle cx={cx} cy={cy} r="26" fill={PANEL} stroke={c} strokeWidth="2" />
      <circle cx={cx} cy={cy - 6} r="7" fill={c} />
      <path d={`M${cx - 12} ${cy + 14}c2-8 7-11 12-11s10 3 12 11`} fill={c} />
    </Frame>
  );
}

const ART: Record<string, (props: { c: string }) => ReactNode> = {
  liveworkspace: Workspace,
  livediagram: Diagram,
  liveplanner: Planner,
  livedocuments: Documents,
  livedesign: Design,
  livehuddle: Huddle,
  liveknowledge: Knowledge,
};

export default function AppArt({ app, color }: { app: string; color: string }) {
  const Art = ART[app];
  return Art ? <Art c={color} /> : null;
}
