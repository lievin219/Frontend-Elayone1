import { Icon } from '../../components/WebUI';
import type { Rehearsal, SongItem } from '../../types';
import type { CalendarEventCardProps } from './calendarTypes';
import { CalendarEventCard } from './CalendarEventCard';
import { CalendarEmpty } from './CalendarEmpty';
import { eventTypeKey, eventTypeLabel, formatTimeRange, isSameDay, relativeDayLabel } from './calendarDateUtils';

type CalendarEventSectionsProps = {
  selectedDay: Date;
  dayEvents: Rehearsal[];
  songs: SongItem[];
  canManage: boolean;
  busyEventId: string | null;
  localResponses: Record<string, 'YES' | 'MAYBE' | 'NO'>;
  onSaveSongs: CalendarEventCardProps['onSaveSongs'];
  onRespond: (eventId: string, status: 'YES' | 'MAYBE' | 'NO') => void;
};

/** Full detail for the day picked in the month grid. */
export function CalendarEventSections(props: CalendarEventSectionsProps) {
  const isToday = isSameDay(new Date().toISOString(), props.selectedDay);
  return (
    <section className="cal-day" aria-label="Selected day">
      <header className="cal-section-head">
        <div>
          <span className="ely-eyebrow">{isToday ? 'Today' : relativeDayLabel(props.selectedDay.toISOString())}</span>
          <h2 className="cal-section-title">{props.selectedDay.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</h2>
        </div>
        <span className="cal-count">{props.dayEvents.length} event{props.dayEvents.length === 1 ? '' : 's'}</span>
      </header>
      {props.dayEvents.length === 0
        ? <CalendarEmpty text="Nothing scheduled for this day. Pick a date with an event in the calendar above." />
        : <div className="cal-day-list">
          {props.dayEvents.map((event) => <CalendarEventCard
            key={event.id}
            event={event}
            songs={props.songs}
            canManage={props.canManage}
            response={props.localResponses[event.id] ?? event.myStatus ?? 'PENDING'}
            busy={props.busyEventId === event.id}
            onSaveSongs={props.onSaveSongs}
            onRespond={(status) => props.onRespond(event.id, status)}
          />)}
        </div>}
    </section>
  );
}

type CalendarUpcomingListProps = {
  events: Rehearsal[];
  selectedDay: Date;
  onSelect: (event: Rehearsal) => void;
};

/** Compact agenda beside the month grid; picking a row jumps the calendar to that day. */
export function CalendarUpcomingList({ events, selectedDay, onSelect }: CalendarUpcomingListProps) {
  return (
    <aside className="cal-upcoming" aria-label="Coming up">
      <header className="cal-section-head">
        <div>
          <span className="ely-eyebrow">Agenda</span>
          <h2 className="cal-section-title">Coming up</h2>
        </div>
        <span className="cal-count">{events.length}</span>
      </header>
      {events.length === 0
        ? <p className="cal-upcoming-empty">No upcoming events have been scheduled.</p>
        : <ol className="cal-upcoming-list">
          {events.map((event) => {
            const start = new Date(event.startsAt);
            const active = isSameDay(event.startsAt, selectedDay);
            return (
              <li key={event.id}>
                <button type="button" className={`cal-upcoming-row${active ? ' is-active' : ''}`} data-type={eventTypeKey(event)} onClick={() => onSelect(event)}>
                  <span className="cal-upcoming-date">
                    <span>{start.toLocaleDateString(undefined, { month: 'short' })}</span>
                    <strong>{start.getDate()}</strong>
                  </span>
                  <span className="cal-upcoming-info">
                    <span className="cal-upcoming-title">{event.title}</span>
                    <span className="cal-upcoming-meta">{relativeDayLabel(event.startsAt)} · {formatTimeRange(event)}</span>
                    <span className="cal-type-tag"><i aria-hidden="true" />{eventTypeLabel(event)}</span>
                  </span>
                  <Icon name="chevron-forward" size={16} />
                </button>
              </li>
            );
          })}
        </ol>}
    </aside>
  );
}
