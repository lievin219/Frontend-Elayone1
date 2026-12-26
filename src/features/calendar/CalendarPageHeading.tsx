import { Icon, Spinner } from '../../components/WebUI';

type CalendarPageHeadingProps = {
  canManage: boolean;
  showCreateForm: boolean;
  refreshing: boolean;
  lastCheckedAt: Date;
  onRefresh: () => void;
  onToggleCreate: () => void;
};

export function CalendarPageHeading({ canManage, showCreateForm, refreshing, lastCheckedAt, onRefresh, onToggleCreate }: CalendarPageHeadingProps) {
  return (
    <header className="cal-header">
      <div className="cal-header-copy">
        <span className="ely-eyebrow">Elayone · Schedule</span>
        <h1 className="ely-title">Calendar</h1>
        <p className="ely-subtitle">
          {canManage ? 'Plan gatherings, build setlists and see who can serve.' : 'See what is coming up and let the team know if you can serve.'}
        </p>
      </div>
      {canManage && (
        <div className="cal-header-actions">
          <span className="cal-sync" aria-live="polite">
            <span className="cal-sync-dot" aria-hidden="true" />
            Live · checked {lastCheckedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <button type="button" className="ely-icon-btn" onClick={onRefresh} disabled={refreshing} aria-label="Refresh event responses" title="Refresh">
            {refreshing ? <Spinner size="small" /> : <Icon name="refresh-outline" size={17} />}
          </button>
          <button type="button" className={`ely-btn ${showCreateForm ? 'ely-btn-ghost' : 'ely-btn-primary'}`} onClick={onToggleCreate}>
            <Icon name={showCreateForm ? 'close' : 'add'} size={17} />
            <span>{showCreateForm ? 'Cancel' : 'New event'}</span>
          </button>
        </div>
      )}
    </header>
  );
}
