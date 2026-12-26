import type { CalendarEventCardProps } from './calendarTypes';
import { CalendarEventHeader } from './CalendarEventHeader';
import { GoogleCalendarButton } from './GoogleCalendarButton';
import { CalendarEventSongs } from './CalendarEventSongs';
import { EventAttendance } from './EventAttendance';
import { eventTypeKey } from './calendarDateUtils';

export function CalendarEventCard(props: CalendarEventCardProps) {
  return (
    <article className="cal-event" data-type={eventTypeKey(props.event)}>
      <CalendarEventHeader event={props.event} response={props.response} canManage={props.canManage} />
      <div className="cal-event-body">
        <CalendarEventSongs event={props.event} songs={props.songs} canManage={props.canManage} onSaveSongs={props.onSaveSongs} />
        <div className="cal-event-side">
          <EventAttendance {...props} />
          <GoogleCalendarButton event={props.event} />
        </div>
      </div>
    </article>
  );
}
