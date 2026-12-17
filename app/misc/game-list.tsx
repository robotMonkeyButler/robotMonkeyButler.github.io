import { Trophy } from 'lucide-react';
import Image from 'next/image';
import { gameGroups } from './games';

function storeUrl(id: string) {
  return /^\d+$/.test(id)
    ? `https://store.steampowered.com/app/${id}/`
    : `https://www.nintendo.com/us/store/products/${id}/`;
}

export function GameList({ intro }: { intro: string }) {
  return (
    <section className="game-list" aria-labelledby="games-heading">
      <div className="games-heading">
        <h2 id="games-heading">Video games</h2>
        <span className="trophy-key"><Trophy size={16} aria-hidden="true" /> All achievements unlocked</span>
      </div>
      <p className="intro-copy">{intro}</p>
      {gameGroups.map(({ category, games }) => (
        <section className="game-category" key={category}>
          <h3>{category}</h3>
          <ul>
            {games.map(({ id, title, allAchievements }) => (
              <li key={id}>
                <a href={storeUrl(id)} target="_blank" rel="noopener noreferrer">
                  <Image
                    unoptimized
                    src={`/images/games/${id}.jpg`}
                    width={320}
                    height={180}
                    loading="lazy"
                    alt=""
                  />
                  {allAchievements && (
                    <span
                      className="game-trophy"
                      title={`${allAchievements}/${allAchievements} achievements unlocked`}
                    >
                      <Trophy size={15} aria-hidden="true" />
                      <span className="sr-only">All {allAchievements} achievements unlocked. </span>
                    </span>
                  )}
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
