'use client';

import Link from 'next/link';
import { useState } from 'react';

const FILTERS = ['All', 'Film', 'Commercial', 'Events', 'Music'];

export default function WorkGrid({ items }) {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? items : items.filter((i) => i.category === filter);
  const count = (f) => (f === 'All' ? items.length : items.filter((i) => i.category === f).length);

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter work">
        {FILTERS.filter((f) => count(f) > 0).map((f) => (
          <button key={f} type="button" role="tab" aria-selected={filter === f} className={filter === f ? 'isActive' : ''} onClick={() => setFilter(f)}>
            {f} <span>{count(f)}</span>
          </button>
        ))}
      </div>
      <ul className="workGridAll">
        {shown.map((i) => (
          <li key={i.id}>
            <Link href={i.href} className="workCard">
              <span className="workImg">
                <img src={i.image} alt="" loading="lazy" />
              </span>
              <span className="workKind">{i.kind}</span>
              <span className="workTitle">{i.title}</span>
              <span className="workSub muted">{i.subtitle}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
