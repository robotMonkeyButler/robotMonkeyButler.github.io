import { PhotoGallery } from '@/components/photo-gallery';
import { InlineLinks } from '@/components/inline-links';
import { SiteNav } from '@/components/site-nav';
import { GameList } from './game-list';
import { misc, profile } from '../content';

export const dynamic = 'force-static';

export const metadata = {
  title: `Misc — ${profile.name}`,
  description: misc.description,
};

export default function Misc() {
  return (
    <div className="site-shell misc-page">
      <SiteNav current="misc" />
      <main>
        <h1>Misc</h1>
        <p className="intro-copy">{misc.description}</p>
        {misc.entries.map(entry => (
          <article key={entry.title}>
            {entry.date && <p className="small-label">{entry.date}</p>}
            <h2>{entry.title}</h2>
            {entry.photos?.length ? <PhotoGallery photos={entry.photos} /> : null}
            <div className="intro-copy">
              {entry.paragraphs?.map((text, index) => (
                <p key={index}><InlineLinks text={text} /></p>
              ))}
            </div>
          </article>
        ))}
        <GameList intro={misc.gamesIntro} />
      </main>
    </div>
  );
}
