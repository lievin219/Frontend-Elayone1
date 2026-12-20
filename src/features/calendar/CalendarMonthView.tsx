import type { Rehearsal } from '../../types';
import { CalendarDayGrid } from './CalendarDayGrid';
import { CalendarMonthControls } from './CalendarMonthControls';

type CalendarMonthViewProps = {
  date: Date;
  selectedDay: Date;
  events: Rehearsal[];
  onSelectDay: (day: Date) => void;
  onShift: (offset: number) => void;
  onToday: () => void;
};

const legend = [
  { key: 'service', label: 'Service' },
  { key: 'rehearsal', label: 'Rehearsal' },
  { key: 'worship-night', label: 'Worship night' },
  { key: 'special-event', label: 'Special' },
];

export function CalendarMonthView(props: CalendarMonthViewProps) {
  return (
    <section className="cal-month" aria-label="Month view">
      <CalendarMonthControls date={props.date} eventCount={props.events.length} onShift={props.onShift} onToday={props.onToday} />
      <CalendarDayGrid date={props.date} selectedDay={props.selectedDay} events={props.events} onSelectDay={props.onSelectDay} />
      <footer className="cal-legend">
        {legend.map((item) => <span key={item.key} className="cal-legend-item" data-type={item.key}><i aria-hidden="true" />{item.label}</span>)}
      </footer>
    </section>
  );
}
