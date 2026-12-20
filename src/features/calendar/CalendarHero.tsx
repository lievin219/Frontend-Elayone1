import type { AttendanceResponseStatus } from '../../api';
import { Icon } from '../../components/WebUI';
import type { Rehearsal } from '../../types';
import { eventTypeKey, eventTypeLabel, formatTimeRange, relativeDayLabel } from './calendarDateUtils';
import { GoogleCalendarButton } from './GoogleCalendarButton';

type CalendarHeroProps = {
  nextEvent: Rehearsal | null;
  canManage: boolean;
  response: AttendanceResponseStatus;
  onShowEvent: (event: Rehearsal) => void;
  actionLabel?: string;
};

const responseCopy: Record<AttendanceResponseStatus, string> = {
  YES: 'You are serving',
  MAYBE: 'You said maybe',
  NO: 'You can’t make it',
  PENDING: 'Reply needed',
};

/** Spotlight for the next gathering: the one thing everyone opens the calendar to find. */
export function CalendarHero({ nextEvent: event, canManage, response, onShowEvent, actionLabel = 'View details' }: CalendarHeroProps) {
  if (!event) {
    return (
      <section className="cal-next cal-next-empty">
        <div className="cal-next-empty-icon"><Icon name="calendar-outline" size={22} /></div>
        <div>
          <span className="ely-eyebrow">Next up</span>
          <h2 className="cal-next-title">Nothing scheduled yet</h2>
          <p className="cal-next-meta">{canManage ? 'Create an event so the ministry knows what is next.' : 'Your next gathering will appear here.'}</p>
        </div>
      </section>
    );
  }

  const start = new Date(event.startsAt);
  const invitees = event.invitees ?? [];
  const confirmed = invitees.length ? invitees.filter((member) => member.status === 'YES').length : event.confirmedCount ?? 0;
  const songCount = event.songs?.length ?? 0;
  const live = Date.now() >= start.getTime() && Date.now() <= Date.parse(event.endsAt);

  return (
    <section className="cal-next" data-type={eventTypeKey(event)}>
      <div className="cal-next-date" aria-hidden="true">
        <span className="cal-next-month">{start.toLocaleDateString(undefined, { month: 'short' })}</span>
        <span className="cal-next-day">{start.getDate()}</span>
        <span className="cal-next-weekday">{start.toLocaleDateString(undefined, { weekday: 'long' })}</span>
      </div>
      <div className="cal-next-body">
        <div className="cal-next-tags">
          <span className="ely-eyebrow">{live ? 'Now' : 'Next up'}</span>
          <span className={`cal-chip cal-chip-countdown${live ? ' is-live' : ''}`}>{live ? 'Happening now' : relativeDayLabel(event.startsAt)}</span>
          <span className="cal-type-tag"><i aria-hidden="true" />{eventTypeLabel(event)}</span>
        </div>
        <h2 className="cal-next-title">{event.title}</h2>
        <ul className="cal-next-facts">
          <li><Icon name="time-outline" size={15} />{formatTimeRange(event)}</li>
          <li><Icon name="location-outline" size={15} />{event.location}</li>
          <li><Icon name="musical-notes-outline" size={15} />{songCount ? `${songCount} song${songCount === 1 ? '' : 's'}` : 'Setlist coming'}</li>
          <li><Icon name="people-outline" size={15} />{confirmed} confirmed</li>
        </ul>
        <div className="cal-next-actions">
          <button type="button" className="ely-btn ely-btn-primary" onClick={() => onShowEvent(event)}>
            <span>{actionLabel}</span>
            <Icon name="arrow-forward" size={15} />
          </button>
          {!canManage && <span className={`cal-response-pill is-${response.toLowerCase()}`}>{responseCopy[response]}</span>}
          <GoogleCalendarButton event={event} />
        </div>
      </div>
    </section>
  );
}
