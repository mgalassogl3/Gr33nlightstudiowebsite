import Link from 'next/link';
import Icon from '@/components/Icon';
import HeroSlides from '@/components/HeroSlides';
import { SpotifyEmbed } from '@/components/Embeds';
import { commercial, films, homeSlides, music, rentalDiscounts, studio } from '@/lib/site';

const index = [
  { href: '/work', title: 'Work', text: 'Films, campaigns, events and music — everything we make.' },
  { href: '/film', title: 'Film', text: 'Hartless, Looking For Hart and the full slate.' },
  { href: '/commercial', title: 'Commercial', text: 'Brand, social, product and event video.' },
  { href: '/music', title: 'Music', text: 'Gr33nlight Music — and the GL3 Hub, coming soon.' },
  { href: '/rentals', title: 'Rentals', text: 'Lighting, grip and camera gear for your shoot.' },
];

export default function Home() {
  const film = films[0];
  const partners = [...commercial.clients.map((c) => c.name), film.collaboration].filter(Boolean);

  return (
    <>
      <HeroSlides slides={homeSlides}>
        <p className="label fadeIn">Gr33nlight Studios</p>
        <h1 className="studioTitle fadeIn fadeIn2">An independent production house.</h1>
        <p className="studioPlaces fadeIn fadeIn3">
          {studio.hq} · {studio.branches.join(' · ')} <span>— producing in {studio.international.join(', ')}</span>
        </p>
      </HeroSlides>

      <section className="section">
        <div className="container">
          <p className="statement">
            Gr33nlight is a production house based in {studio.hq}, with teams in {studio.branches.slice(0, -1).join(', ')} and{' '}
            {studio.branches.at(-1)}.{' '}
            <em>
              We develop and shoot original films, make commercial work for brands, release music, and light other people’s sets — at home and in{' '}
              {studio.international.slice(0, -1).join(', ')} and {studio.international.at(-1)}.
            </em>
          </p>
        </div>
      </section>

      <section className="section sectionTop" style={{ paddingTop: 0, borderTop: 0 }}>
        <div className="container">
          <ul className="index">
            {index.map((item, i) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <span className="indexNum">0{i + 1}</span>
                  <span className="indexTitle">{item.title}</span>
                  <span className="indexText">{item.text}</span>
                  <Icon name="arrow" size={22} className="indexArrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {film.banner && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <figure className="wideStill">
              <Link href="/hartless" aria-label={`${film.title} — about the film`}>
                <img src={film.banner} alt={`Still from ${film.title}`} loading="lazy" />
              </Link>
              <figcaption>
                <span>{film.title}</span>
                <span>
                  A Gr33nlight film · with {film.collaboration} · {film.release}
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      <section className="section sectionTop">
        <div className="container">
          <p className="label">Worked with</p>
          <ul className="workedWith">
            {partners.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <div className="btnRow">
            <Link href="/work" className="arrowLink">
              See the work <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section sectionTop">
        <div className="container">
          <p className="label">Now</p>
          <div className="features">
            <div className="feature">
              <span className="muted">Rentals · pickup or delivery</span>
              <h2 className="h2">Lighting, grip & camera</h2>
              <p className="muted">
                Fifteen GVM LEDs, a Dana Dolly, C-stands, a Lumix GX8 kit and more. Students {rentalDiscounts.student.percent}% off, first
                rental {rentalDiscounts.firstTime.percent}% off.
              </p>
              <Link href="/rentals" className="arrowLink">
                See the gear <Icon name="arrow" size={16} />
              </Link>
            </div>
            <div className="feature">
              <span className="muted">Gr33nlight Music · on the roster</span>
              <h2 className="h2">{music.artist}</h2>
              {music.spotify[0] && <SpotifyEmbed url={music.spotify[0]} compact title={`${music.artist} on Spotify`} />}
              <Link href="/music" className="arrowLink">
                Gr33nlight Music <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
