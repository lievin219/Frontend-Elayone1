import { Icon } from '../../components/WebUI';
import type { AdminNotice } from './adminTypes';

export function AdminNoticeBanner({ notice }: { notice: AdminNotice | null }) {
  if (!notice) return null;
  const success = notice.type === 'success';
  return (
    <div className={`ely-notice ${success ? 'is-success' : 'is-error'}`} role={success ? 'status' : 'alert'}>
      <Icon name={success ? 'checkmark-circle' : 'information-circle-outline'} size={16} />
      <span>{notice.text}</span>
    </div>
  );
}
