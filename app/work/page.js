import PageHero from '@/components/PageHero';
import WorkGrid from '@/components/WorkGrid';
import { allWork } from '@/lib/work';
import { studio } from '@/lib/site';

export const metadata = {
  title: 'Work',
  description: 'Films, commercial campaigns, social content, event coverage and music from Gr33nlight Studios.',
};

export default function WorkPage() {
  return (
    <>
      <PageHero label="Work" title="Everything we make.">
        <p>
          Original films and series, campaigns for brands, live events and music — made by our teams in {studio.hq},{' '}
          {studio.branches.join(', ')} and on location in {studio.international.join(', ')}.
        </p>
      </PageHero>
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="container">
          <WorkGrid items={allWork()} />
        </div>
      </section>
    </>
  );
}
