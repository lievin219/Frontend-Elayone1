import { useCallback, useEffect, useRef, useState } from 'react';
import type { CalendarScreenProps, CalendarNotice as Notice } from './calendarTypes';
import { CalendarHero } from './CalendarHero';
import { CalendarPageHeading } from './CalendarPageHeading';
import { CalendarCreateEventForm } from './CalendarCreateEventForm';
import { CalendarNotice } from './CalendarNotice';
import { CalendarMonthView } from './CalendarMonthView';
import { CalendarEventSections, CalendarUpcomingList } from './CalendarEventSections';
import { getMonthEvents, getUpcomingEvents, isSameDay } from './calendarDateUtils';
import { useCalendarNavigation } from './useCalendarNavigation';
import { useCalendarRefresh } from './useCalendarRefresh';
import { useEventResponses } from './useEventResponses';

export function CalendarPage(props: CalendarScreenProps) {
  const [notice, setNotice] = useState<Notice | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const notify = useCallback((next: Notice) => setNotice(next), []);
  const navigation = useCalendarNavigation();
  const refresh = useCalendarRefresh(props.canManage, props.onRefresh, notify);
  const responses = useEventResponses(props.onRespond, notify);
  const monthEvents = getMonthEvents(props.events, navigation.viewDate);
  const dayEvents = monthEvents.filter((event) => isSameDay(event.startsAt, navigation.selectedDay));
  const upcomingEvents = getUpcomingEvents(props.events);
  const nextEvent = upcomingEvents[0] ?? null;

  // Open on something useful: if today is empty, preselect the next event's day (same month only).
  const autoSelected = useRef(false);
  const { setSelectedDay } = navigation;
  useEffect(() => {
    if (autoSelected.current || !props.events.length) return;
    autoSelected.current = true;
    const today = new Date();
    if (!nextEvent || props.events.some((event) => isSameDay(event.startsAt, today))) return;
    const nextDate = new Date(nextEvent.startsAt);
    if (nextDate.getFullYear() === today.getFullYear() && nextDate.getMonth() === today.getMonth()) setSelectedDay(nextDate);
  }, [props.events, nextEvent, setSelectedDay]);

  // Jump to a day and bring its details into view.
  const openEvent = (event: Parameters<typeof navigation.showEventDate>[0]) => {
    navigation.showEventDate(event);
    window.requestAnimationFrame(() => document.querySelector('.cal-day')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  };

  return (
    <div className="cal">
      <CalendarPageHeading
        canManage={props.canManage}
        showCreateForm={showCreateForm}
        refreshing={refresh.refreshing}
        lastCheckedAt={refresh.lastCheckedAt}
        onRefresh={refresh.refreshNow}
        onToggleCreate={() => setShowCreateForm((visible) => !visible)}
      />
      {props.canManage && showCreateForm && <CalendarCreateEventForm songs={props.songs} onCreated={props.onEventCreated} onNotice={notify} onClose={() => setShowCreateForm(false)} />}
      <CalendarNotice notice={notice} />
      <CalendarHero nextEvent={nextEvent} canManage={props.canManage} response={nextEvent ? responses.localResponses[nextEvent.id] ?? nextEvent.myStatus ?? 'PENDING' : 'PENDING'} onShowEvent={openEvent} />
      <div className="cal-layout">
        <CalendarMonthView
          date={navigation.viewDate}
          selectedDay={navigation.selectedDay}
          events={monthEvents}
          onSelectDay={navigation.setSelectedDay}
          onShift={navigation.shiftMonth}
          onToday={navigation.jumpToToday}
        />
        <CalendarEventSections
          selectedDay={navigation.selectedDay}
          dayEvents={dayEvents}
          songs={props.songs}
          canManage={props.canManage}
          busyEventId={responses.busyEventId}
          localResponses={responses.localResponses}
          onSaveSongs={props.onSaveSongs}
          onRespond={responses.saveResponse}
        />
        <CalendarUpcomingList events={upcomingEvents.slice(0, 8)} selectedDay={navigation.selectedDay} onSelect={openEvent} />
      </div>
    </div>
  );
}
