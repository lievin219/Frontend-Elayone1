import { Icon } from '../../components/WebUI';
import type { CalendarNotice as Notice } from './calendarTypes';

export function CalendarNotice({ notice }: { notice: Notice | null }) {
  if (!notice) return null;
  const success = notice.type === 'success';
  return (
    <div className={`ely-notice ${success ? 'is-success' : 'is-error'}`} role="alert">
      <Icon name={success ? 'checkmark-circle' : 'information-circle-outline'} size={16} />
      <span>{notice.message}</span>
    </div>
  );
}
