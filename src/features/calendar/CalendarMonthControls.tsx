import { Icon } from '../../components/WebUI';

type CalendarMonthControlsProps = {
  date: Date;
  eventCount: number;
  onShift: (offset: number) => void;
  onToday: () => void;
};

export function CalendarMonthControls({ date, eventCount, onShift, onToday }: CalendarMonthControlsProps) {
  return (
    <div className="cal-month-head">
      <div>
        <h2 className="cal-month-title">
          {date.toLocaleDateString(undefined, { month: 'long' })} <span>{date.getFullYear()}</span>
        </h2>
        <p className="cal-month-caption">{eventCount ? `${eventCount} event${eventCount === 1 ? '' : 's'} this month` : 'No events this month'}</p>
      </div>
      <div className="cal-month-nav">
        <button type="button" className="ely-btn ely-btn-ghost ely-btn-sm" onClick={onToday}>Today</button>
        <div className="cal-month-arrows">
          <button type="button" className="ely-icon-btn" onClick={() => onShift(-1)} aria-label="Previous month"><Icon name="chevron-back" size={17} /></button>
          <button type="button" className="ely-icon-btn" onClick={() => onShift(1)} aria-label="Next month"><Icon name="chevron-forward" size={17} /></button>
        </div>
      </div>
    </div>
  );
}
