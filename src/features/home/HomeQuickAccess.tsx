import { Icon } from '../../components/WebUI';
import type { Tab } from '../../types';

type HomeQuickAccessProps = {
  canManage: boolean;
  onOpenTab: (tab: Tab) => void;
  onSendUpdate: () => void;
  onOpenNotifications: () => void;
};

export function HomeQuickAccess({ canManage, onOpenTab, onSendUpdate, onOpenNotifications }: HomeQuickAccessProps) {
  const actions = [
    { icon: 'calendar-outline', label: 'Calendar', hint: 'Events and availability', onPress: () => onOpenTab('Calendar') },
    { icon: 'musical-notes-outline', label: 'Song library', hint: 'Keys and previews', onPress: () => onOpenTab('Songs') },
    { icon: 'person-outline', label: 'My profile', hint: 'Account and attendance', onPress: () => onOpenTab('Profile') },
    canManage
      ? { icon: 'megaphone-outline', label: 'Send update', hint: 'Post to the ministry', onPress: onSendUpdate }
      : { icon: 'notifications-outline', label: 'Updates', hint: 'News and reminders', onPress: onOpenNotifications },
  ];
  return (
    <section className="home-quick-v2" aria-label="Quick access">
      <header className="home-panel-head">
        <div>
          <span className="ely-eyebrow">Shortcuts</span>
          <h2 className="home-panel-title">Quick access</h2>
        </div>
      </header>
      <div className="home-quick-tiles">
        {actions.map((action) => (
          <button key={action.label} type="button" className="home-tile" onClick={action.onPress}>
            <span className="home-tile-icon"><Icon name={action.icon} size={18} /></span>
            <span className="home-tile-copy">
              <span className="home-tile-label">{action.label}</span>
              <span className="home-tile-hint">{action.hint}</span>
            </span>
            <Icon name="arrow-forward" size={15} />
          </button>
        ))}
      </div>
    </section>
  );
}
