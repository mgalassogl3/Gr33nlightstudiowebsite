import Link from 'next/link';
import Logo from './Logo';
import SocialLinks from './SocialLinks';
import { navItems } from '@/lib/nav';
import { site, studio } from '@/lib/site';
import { mailtoHref, smsHref, telHref } from '@/lib/links';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footerCta">
          <Link href="/contact">Let’s make something →</Link>
        </p>
        <div className="footerGrid">
          <div>
            <Logo />
            <p className="muted footerTag">{site.tagline}</p>
            <SocialLinks links={site.socials} />
          </div>
          <nav aria-label="Footer">
            <h2 className="footerHead">Studio</h2>
            <ul className="footerList">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
          <div>
            <h2 className="footerHead">Contact</h2>
            <ul className="footerList">
              <li>
                <a href={telHref}>{site.phoneDisplay}</a>
              </li>
              <li>
                <a href={smsHref()}>Text us</a>
              </li>
              {site.email && (
                <li>
                  <a href={mailtoHref()}>{site.email}</a>
                </li>
              )}
              <li className="muted">HQ: {site.location}</li>
              <li className="muted">{studio.branches.join(' · ')}</li>
            </ul>
          </div>
        </div>
        <div className="footerBottom muted">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>
            GL3 · {studio.hq} · {studio.branches.join(' · ')}
          </span>
        </div>
      </div>
    </footer>
  );
}
