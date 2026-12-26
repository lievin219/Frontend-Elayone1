import type { CalendarEventCardProps } from './calendarTypes';
import { EventInviteeList } from './EventInviteeList';

const SEGMENTS = [
  { key: 'YES', label: 'Available' },
  { key: 'MAYBE', label: 'Maybe' },
  { key: 'NO', label: 'Unavailable' },
  { key: 'PENDING', label: 'No reply' },
] as const;

export function EventAttendanceSummary({ event }: Pick<CalendarEventCardProps, 'event'>) {
  const invitees = event.invitees ?? [];
  if (!invitees.length) {
    return (
      <section className="cal-attendance">
        <header className="cal-block-head"><span className="cal-block-title">Responses</span></header>
        <p className="cal-attendance-total"><strong>{event.confirmedCount ?? 0}</strong> confirmed</p>
      </section>
    );
  }
  const counts = Object.fromEntries(SEGMENTS.map(({ key }) => [key, invitees.filter((member) => member.status === key).length])) as Record<typeof SEGMENTS[number]['key'], number>;
  return (
    <section className="cal-attendance">
      <header className="cal-block-head">
        <span className="cal-block-title">Responses</span>
        <span className="cal-attendance-ratio">{counts.YES}/{invitees.length} serving</span>
      </header>
      <div className="cal-attendance-bar" role="img" aria-label={SEGMENTS.map(({ key, label }) => `${counts[key]} ${label}`).join(', ')}>
        {SEGMENTS.map(({ key }) => counts[key] > 0 && <span key={key} className={`is-${key.toLowerCase()}`} style={{ flexGrow: counts[key] }} />)}
      </div>
      <ul className="cal-attendance-legend">
        {SEGMENTS.map(({ key, label }) => <li key={key} className={`is-${key.toLowerCase()}`}><i aria-hidden="true" />{label}<strong>{counts[key]}</strong></li>)}
      </ul>
      <EventInviteeList invitees={invitees} />
    </section>
  );
}
