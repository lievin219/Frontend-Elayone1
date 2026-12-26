import { Icon } from '../../components/WebUI';

export function CalendarEmpty({ text }: { text: string }) {
  return (
    <div className="cal-empty">
      <span className="cal-empty-icon"><Icon name="calendar-outline" size={20} /></span>
      <p>{text}</p>
    </div>
  );
}
