import { Icon, Spinner } from '../../components/WebUI';
import type { CalendarEventCardProps } from './calendarTypes';

const options = [
  { value: 'YES', label: 'I’m available', icon: 'checkmark' },
  { value: 'MAYBE', label: 'Not sure', icon: 'help-circle-outline' },
  { value: 'NO', label: 'Can’t make it', icon: 'close' },
] as const;

export function MemberAvailabilityButtons({ event, response, busy, onRespond }: Pick<CalendarEventCardProps, 'event' | 'response' | 'busy' | 'onRespond'>) {
  return (
    <section className="cal-attendance">
      <header className="cal-block-head">
        <span className="cal-block-title">{event.invitationOnly ? 'You’re invited' : 'Can you serve?'}</span>
      </header>
      <div className="cal-rsvp" role="radiogroup" aria-label="Your availability">
        {options.map((option) => {
          const active = response === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={busy}
              className={`cal-rsvp-btn is-${option.value.toLowerCase()}${active ? ' is-active' : ''}`}
              onClick={() => onRespond(option.value)}
            >
              {busy && active ? <Spinner size="small" /> : <Icon name={option.icon} size={15} />}
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
