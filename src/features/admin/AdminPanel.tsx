import { useEffect, useState } from 'react';
import { Icon } from '../../components/WebUI';
import { useMemberManagement } from './useMemberManagement';
import { MemberDirectory } from './MemberDirectory';
import { MemberAccountForm } from './MemberAccountForm';
import { EventPlanForm } from './EventPlanForm';
import { AnnouncementManagement } from './AnnouncementManagement';
import { SongManagement } from './SongManagement';
import { AnnouncementComposer } from './AnnouncementComposer';
import { AdminNoticeBanner } from './AdminNoticeBanner';
import type { AdminPanelProps } from './adminTypes';

export type { AdminPanelProps } from './adminTypes';

type Section = 'people' | 'events' | 'updates' | 'songs';

export function AdminPanel(props: AdminPanelProps) {
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [section, setSection] = useState<Section>('people');
  const members = useMemberManagement(setNotice);

  // "Send update" from Home lands on the Updates tab with the composer focused.
  useEffect(() => {
    if (!props.focusAnnouncementComposer) return;
    setSection('updates');
    window.requestAnimationFrame(() => {
      const composer = document.getElementById('announcement-composer');
      composer?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      composer?.querySelector<HTMLInputElement>('input')?.focus({ preventScroll: true });
    });
    props.onAnnouncementComposerFocused?.();
  }, [props.focusAnnouncementComposer, props.onAnnouncementComposerFocused]);

  const tabs: Array<{ key: Section; label: string; icon: string; count?: number }> = [
    { key: 'people', label: 'People', icon: 'people-outline', count: members.users.length },
    { key: 'events', label: 'Events', icon: 'calendar-outline' },
    { key: 'updates', label: 'Updates', icon: 'megaphone-outline', count: props.announcements.length },
    { key: 'songs', label: 'Songs', icon: 'musical-notes-outline', count: props.songs.length },
  ];

  return (
    <div className="adm">
      <header className="adm-header">
        <div>
          <span className="ely-eyebrow">Elayone · Admin</span>
          <h1 className="ely-title">Lead the ministry</h1>
          <p className="ely-subtitle">Manage people, plan events, post updates and keep the song library current.</p>
        </div>
        <div className="adm-access">
          <Icon name="shield-checkmark-outline" size={16} />
          <span><strong>Leader access</strong> Changes are shared with the whole ministry.</span>
        </div>
      </header>

      <nav className="adm-tabs" role="tablist" aria-label="Admin sections">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            id={`adm-tab-${tab.key}`}
            aria-selected={section === tab.key}
            aria-controls={`adm-panel-${tab.key}`}
            className={`adm-tab${section === tab.key ? ' is-active' : ''}`}
            onClick={() => setSection(tab.key)}
          >
            <Icon name={tab.icon} size={16} />
            <span>{tab.label}</span>
            {tab.count !== undefined && <em>{tab.count}</em>}
          </button>
        ))}
      </nav>

      <AdminNoticeBanner notice={notice} />

      <section className={`adm-panel adm-panel-${section}`} role="tabpanel" id={`adm-panel-${section}`} aria-labelledby={`adm-tab-${section}`}>
        {section === 'people' && <>
          <MemberDirectory management={members} />
          <aside className="adm-aside"><MemberAccountForm management={members} /></aside>
        </>}
        {section === 'events' && <EventPlanForm songs={props.songs} members={members} onRehearsalAdded={props.onRehearsalAdded} setNotice={setNotice} busy={busy} setBusy={setBusy} />}
        {section === 'updates' && <>
          <AnnouncementComposer onPublished={props.onAnnouncementPublished} setNotice={setNotice} busy={busy} setBusy={setBusy} />
          <aside className="adm-aside"><AnnouncementManagement announcements={props.announcements} onPublished={props.onAnnouncementPublished} onDeleted={props.onAnnouncementDeleted} setNotice={setNotice} busy={busy} setBusy={setBusy} /></aside>
        </>}
        {section === 'songs' && <SongManagement songs={props.songs} onAdded={props.onSongAdded} onDeleted={props.onSongDeleted} setNotice={setNotice} busy={busy} setBusy={setBusy} />}
      </section>
    </div>
  );
}
