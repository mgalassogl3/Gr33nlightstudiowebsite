// Film-style credits: role on the left, name on the right. Entries without a
// name are skipped. A `url` links the name (internal paths open in place).
export default function People({ people }) {
  const list = (people || []).filter((p) => p.name);
  if (!list.length) return null;
  return (
    <dl className="credits">
      {list.map((p) => (
        <div key={`${p.name}-${p.role}`} className="creditRow">
          <dt>{p.role}</dt>
          <dd>
            {p.url ? (
              <a
                href={p.url}
                className="creditLink"
                {...(p.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {p.name}
              </a>
            ) : (
              p.name
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
