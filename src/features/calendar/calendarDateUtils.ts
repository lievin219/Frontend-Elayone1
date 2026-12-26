import type { Rehearsal } from '../../types';

export function isSameDay(dateString: string, day: Date) {
  const date = new Date(dateString);
  return date.getFullYear() === day.getFullYear()
    && date.getMonth() === day.getMonth()
    && date.getDate() === day.getDate();
}

export function getMonthEvents(events: Rehearsal[], date: Date) {
  return events
    .filter((event) => {
      const startsAt = new Date(event.startsAt);
      return startsAt.getFullYear() === date.getFullYear()
        && startsAt.getMonth() === date.getMonth();
    })
    .sort((left, right) => Date.parse(left.startsAt) - Date.parse(right.startsAt));
}

export function getUpcomingEvents(events: Rehearsal[]) {
  return events
    .filter((event) => Date.parse(event.endsAt) >= Date.now())
    .sort((left, right) => Date.parse(left.startsAt) - Date.parse(right.startsAt));
}

export function getCalendarCells(date: Date): Array<number | null> {
  const year = date.getFullYear();
  const month = date.getMonth();
  const blanks = new Array<number | null>(new Date(year, month, 1).getDay()).fill(null);
  const days = Array.from({ length: new Date(year, month + 1, 0).getDate() }, (_, index) => index + 1);
  return [...blanks, ...days];
}

export function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** "Today", "Tomorrow", "In 3 days", "Yesterday", "5 days ago" */
export function relativeDayLabel(dateString: string, now = new Date()) {
  const days = Math.round((startOfDay(new Date(dateString)).getTime() - startOfDay(now).getTime()) / 86_400_000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days === -1) return 'Yesterday';
  return days > 0 ? `In ${days} days` : `${-days} days ago`;
}

export function formatTime(dateString: string) {
  return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function formatTimeRange(event: Pick<Rehearsal, 'startsAt' | 'endsAt'>) {
  return `${formatTime(event.startsAt)} – ${formatTime(event.endsAt)}`;
}

export function eventTypeKey(event: Pick<Rehearsal, 'eventType'>) {
  return (event.eventType ?? 'REHEARSAL').toLowerCase().replace('_', '-');
}

export function eventTypeLabel(event: Pick<Rehearsal, 'eventType' | 'eventTypeName' | 'customEventType'>) {
  if (event.eventType === 'CUSTOM' && event.customEventType) return event.customEventType;
  const raw = event.eventTypeName ?? event.eventType ?? 'REHEARSAL';
  return raw.toLowerCase().replace(/_/g, ' ').replace(/^\w/, (letter) => letter.toUpperCase());
}
