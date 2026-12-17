import { profile } from '@/app/content';

export function SiteNav({ current }: { current: 'home' | 'misc' }) {
  return (
    <nav className="site-nav" aria-label="Main">
      {current === 'misc' && (
        <a className="site-author" href="/">
          {profile.photo && <img src={profile.photo} alt="" width={36} height={36} />}
          {profile.name}
        </a>
      )}
      <a href="/" aria-current={current === 'home' ? 'page' : undefined}>Home</a>
      <a href="/misc/" aria-current={current === 'misc' ? 'page' : undefined}>Misc</a>
    </nav>
  );
}
