import Link from 'next/link';
import PageHero from '@/components/PageHero';
import People from '@/components/People';
import Icon from '@/components/Icon';
import { collective, commercial, films, projects, studio } from '@/lib/site';

export const metadata = {
  title: 'Studio',
  description: `Gr33nlight Studios is an independent production house based in ${studio.hq}, with teams in ${studio.branches.join(', ')} and productions in ${studio.international.join(', ')}.`,
};

export default function StudioPage() {
  const stats = [
    { n: films.length + projects.length, label: 'Films & series on the slate' },
    { n: commercial.clients.length, label: 'Brands & businesses' },
    { n: 1 + studio.branches.length, label: 'US locations' },
    { n: studio.international.length, label: 'Countries abroad' },
  ];

  return (
    <>
      <PageHero label="Studio" title="One studio. Many hands." image="/images/set/cast-crew.webp" position="center 40%">
        <p>
          Gr33nlight Studios — GL3 — brings writers, directors, crews, artists and partners together to make films, commercial work and
          music.
        </p>
      </PageHero>

      <section className="section">
        <div className="container">
          <ul className="stats">
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.n}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section sectionTop" id="locations">
        <div className="container">
          <div className="sectionHead">
            <h2 className="h2">Where we work</h2>
            <p className="muted">Headquartered in New Jersey, with teams on the ground across the US and productions abroad.</p>
          </div>
          <div className="places">
            <div>
              <p className="label">Headquarters</p>
              <p className="place">{studio.hq}</p>
              <p className="muted">{studio.hqDetail}</p>
            </div>
            <div>
              <p className="label">Branches</p>
              {studio.branches.map((b) => (
                <div key={b}>
                  <p className="place">{b}</p>
                  {studio.branchLeads?.[b] && <p className="muted placeLead">with {studio.branchLeads[b]}</p>}
                </div>
              ))}
            </div>
            <div>
              <p className="label">Productions in</p>
              {studio.international.map((c) => (
                <p key={c} className="place">
                  {c}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section sectionTop" id="collective">
        <div className="container">
          <div className="sectionHead">
            <h2 className="h2">The collective</h2>
            <p className="muted">The partners and artists behind the work.</p>
          </div>
          <p className="label">Partners</p>
          <People people={collective.partners} />
          {collective.collaborators.length > 0 && (
            <>
              <p className="label" style={{ marginTop: 56 }}>
                Collaborators
              </p>
              <People people={collective.collaborators} />
            </>
          )}
          <p className="label" style={{ marginTop: 56 }}>
            Artists
          </p>
          <People people={collective.artists} />
        </div>
      </section>

      <section className="section sectionTop">
        <div className="container split">
          <h2 className="h2">Work with the studio.</h2>
          <div>
            <p className="lead" style={{ marginTop: 0 }}>
              Partners for financing and co-production, brands looking for a crew, artists looking for a home — let’s talk.
            </p>
            <div className="btnRow">
              <Link href="/contact" className="btn btnPrimary">
                Get in touch
              </Link>
              <Link href="/work" className="arrowLink">
                See the work <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
