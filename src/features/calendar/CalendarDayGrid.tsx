import type { Rehearsal } from '../../types';
import { eventTypeKey, formatTime, getCalendarCells, isSameDay } from './calendarDateUtils';

type CalendarDayGridProps = {
  date: Date;
  selectedDay: Date;
  events: Rehearsal[];
  onSelectDay: (day: Date) => void;
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MAX_CHIPS = 2;

export function CalendarDayGrid({ date, selectedDay, events, onSelectDay }: CalendarDayGridProps) {
  const cells = getCalendarCells(date);
  while (cells.length % 7 !== 0) cells.push(null);
  return (
    <div className="cal-grid" role="grid" aria-label={date.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}>
      {WEEKDAYS.map((label) => <span key={label} className="cal-weekday" role="columnheader">{label}</span>)}
      {cells.map((day, index) => day === null
        ? <span key={`blank-${index}`} className="cal-cell cal-cell-blank" aria-hidden="true" />
        : <CalendarDay key={day} day={day} month={date} selectedDay={selectedDay} events={events} onSelectDay={onSelectDay} />)}
    </div>
  );
}

function CalendarDay({ day, month, selectedDay, events, onSelectDay }: Omit<CalendarDayGridProps, 'date'> & { month: Date; day: number }) {
  const date = new Date(month.getFullYear(), month.getMonth(), day);
  const dayEvents = events.filter((event) => isSameDay(event.startsAt, date));
  const selected = isSameDay(selectedDay.toISOString(), date);
  const today = isSameDay(new Date().toISOString(), date);
  const label = `${date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}${dayEvents.length ? `, ${dayEvents.length} event${dayEvents.length === 1 ? '' : 's'}` : ''}${today ? ', today' : ''}`;
  const classes = ['cal-cell', dayEvents.length && 'has-events', today && 'is-today', selected && 'is-selected'].filter(Boolean).join(' ');
  return (
    <button type="button" role="gridcell" className={classes} onClick={() => onSelectDay(date)} aria-selected={selected} aria-label={label}>
      <span className="cal-cell-num">{day}</span>
      {dayEvents.length > 0 && (
        <span className="cal-cell-events">
          {dayEvents.slice(0, MAX_CHIPS).map((event) => (
            <span key={event.id} className="cal-cell-chip" data-type={eventTypeKey(event)}>
              <i aria-hidden="true" />
              <span className="cal-cell-chip-title" title={`${formatTime(event.startsAt)} · ${event.title}`}>{event.title}</span>
            </span>
          ))}
          {dayEvents.length > MAX_CHIPS && <span className="cal-cell-more">+{dayEvents.length - MAX_CHIPS} more</span>}
        </span>
      )}
      {dayEvents.length > 0 && (
        <span className="cal-cell-dots" aria-hidden="true">
          {dayEvents.slice(0, 3).map((event) => <i key={event.id} data-type={eventTypeKey(event)} />)}
        </span>
      )}
    </button>
  );
}
