import { Icon } from '../../components/WebUI';
import type { CalendarEventCardProps } from './calendarTypes';
import { responseLabels } from '../../types';
import { eventTypeLabel, formatTimeRange } from './calendarDateUtils';

export function CalendarEventHeader({ event, response, canManage }: Pick<CalendarEventCardProps, 'event' | 'response' | 'canManage'>) {
  const start = new Date(event.startsAt);
  const responseText = response === 'PENDING' && event.invitationOnly ? 'Awaiting response' : responseLabels[response];
  return (
    <header className="cal-event-head">
      <div className="cal-event-date" aria-hidden="true">
        <span>{start.toLocaleDateString(undefined, { weekday: 'short' })}</span>
        <strong>{start.getDate()}</strong>
        <span>{start.toLocaleDateString(undefined, { month: 'short' })}</span>
      </div>
      <div className="cal-event-info">
        <div className="cal-event-tags">
          <span className="cal-type-tag"><i aria-hidden="true" />{eventTypeLabel(event)}</span>
          <span className="cal-scope">{event.invitationOnly ? 'Personal invite' : 'Whole ministry'}</span>
          {(event.recurrenceTotal ?? 1) > 1 && <span className="cal-scope">{event.recurrenceIndex} of {event.recurrenceTotal}</span>}
        </div>
        <h3 className="cal-event-title">{event.title}</h3>
        <p className="cal-event-meta">
          <span><Icon name="time-outline" size={14} />{formatTimeRange(event)}</span>
          <span><Icon name="location-outline" size={14} />{event.location}</span>
        </p>
      </div>
      {!canManage && <span className={`cal-response-pill is-${response.toLowerCase()}`}>{responseText}</span>}
    </header>
  );
}
