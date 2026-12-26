import { Icon, Spinner } from '../../components/WebUI';
import type { AnnouncementItem } from '../../types';

type HomeUpdatesCardProps = {
  announcements: AnnouncementItem[];
  isRefreshing: boolean;
  lastUpdated: string | null;
  onRefresh: () => void;
  onOpenNotifications: () => void;
};

const VISIBLE = 2;

export function HomeUpdatesCard({ announcements, isRefreshing, lastUpdated, onRefresh, onOpenNotifications }: HomeUpdatesCardProps) {
  const latest = announcements.slice(0, VISIBLE);
  return (
    <section className="home-updates" aria-label="Ministry updates">
      <header className="home-panel-head">
        <div>
          <span className="ely-eyebrow">Ministry updates</span>
          <h2 className="home-panel-title">Latest news</h2>
        </div>
        <button type="button" className="ely-icon-btn" onClick={onRefresh} disabled={isRefreshing} aria-label="Refresh dashboard information" title="Refresh">
          {isRefreshing ? <Spinner size="small" /> : <Icon name="refresh-outline" size={16} />}
        </button>
      </header>
      {latest.length === 0
        ? <p className="home-updates-empty">No updates yet. Check back soon.</p>
        : <ul className="home-updates-list">
          {latest.map((item) => (
            <li key={item.id} className={item.priority === 'IMPORTANT' ? 'is-important' : undefined}>
              <div className="home-update-meta">
                {item.priority === 'IMPORTANT' && <span className="home-update-flag">Important</span>}
                <span>{new Date(item.createdAt).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span>
                <span>· {item.authorName ?? 'Elayone team'}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.message}</p>
            </li>
          ))}
        </ul>}
      <footer className="home-updates-foot">
        <span>{lastUpdated ? `Updated ${lastUpdated}` : 'Loading updates…'}</span>
        <button type="button" className="ely-btn ely-btn-ghost ely-btn-sm" onClick={onOpenNotifications}>
          <span>{announcements.length > VISIBLE ? `All ${announcements.length} updates` : 'All updates'}</span>
          <Icon name="arrow-forward" size={14} />
        </button>
      </footer>
    </section>
  );
}
