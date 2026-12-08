import { stack } from '@/lib/content';

/** The stack as JSON, one key a row with its values wrapping under themselves, so it reads at any width. */
export default function StackJson() {
  const entries = Object.entries(stack);
  return (
    <div className="font-mono text-sm leading-relaxed">
      <div>{'{'}</div>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-1.5 pl-4">
        {entries.map(([key, values], i) => (
          <div key={key} className="contents">
            <dt className="text-sky">&quot;{key}&quot;:</dt>
            <dd className="m-0">
              <span className="text-muted">[</span>
              {values.map((v, j) => (
                <span key={v}>
                  <span className="text-[#a3e635]">&quot;{v}&quot;</span>
                  {j < values.length - 1 && <span className="text-muted">, </span>}
                </span>
              ))}
              <span className="text-muted">]{i < entries.length - 1 ? ',' : ''}</span>
            </dd>
          </div>
        ))}
      </dl>
      <div>{'}'}</div>
    </div>
  );
}
