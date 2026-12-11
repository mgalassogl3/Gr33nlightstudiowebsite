import { commercial, films, music, projects } from './site';

// Everything the studio makes, flattened into one list for /work.
// Each item: { id, category, kind, title, subtitle, image, href }.
export function allWork() {
  const items = [];

  for (const f of films) {
    items.push({
      id: f.slug,
      category: 'Film',
      kind: `${f.genre} · ${f.status}`,
      title: f.title,
      subtitle: f.collaboration ? `With ${f.collaboration} · ${f.release}` : f.release,
      image: f.stills?.[0] || f.banner,
      href: `/${f.slug}`,
    });
  }

  for (const p of projects) {
    items.push({
      id: p.slug,
      category: 'Film',
      kind: `${p.format} · ${p.status === 'script' ? 'Completed script' : 'In development'}`,
      title: p.title,
      subtitle: p.genre,
      image: p.poster,
      href: `/film#${p.slug}`,
    });
  }

  const featured = commercial.projects.filter((p) => !p.vertical && !p.group);
  for (const p of featured) {
    items.push({
      id: `${p.client}-${p.title}`,
      category: 'Commercial',
      kind: p.type,
      title: p.client,
      subtitle: p.title,
      image: p.poster,
      href: '/commercial#work',
    });
  }

  // One "Social" card per client, using that client's first vertical cut.
  const social = commercial.projects.filter((p) => p.vertical && !p.group);
  const seen = new Set();
  for (const p of social) {
    if (seen.has(p.client)) continue;
    seen.add(p.client);
    items.push({
      id: `${p.client}-social`,
      category: 'Commercial',
      kind: 'Social content',
      title: p.client,
      subtitle: `${social.filter((s) => s.client === p.client).length} vertical cuts`,
      image: p.poster,
      href: '/commercial#social',
    });
  }

  const events = commercial.projects.filter((p) => p.group === 'events');
  if (events.length) {
    items.push({
      id: 'events',
      category: 'Events',
      kind: 'Live coverage · Education',
      title: events[0].client,
      subtitle: 'Curl education class',
      image: events[0].poster,
      href: '/commercial#events',
    });
  }

  items.push({
    id: 'marcus-glass',
    category: 'Music',
    kind: 'Gr33nlight Music · Artist',
    title: music.artist,
    subtitle: 'Streaming on Spotify',
    image: music.photo2 || music.photo,
    href: '/music',
  });

  return items.filter((i) => i.image);
}
