import type { AttendanceSummary } from '../../api';
import type { AnnouncementItem, Rehearsal, SongItem, Tab } from '../../types';

export type HomeDashboardProps = {
  formattedDate: string;
  formattedTime: string;
  welcomeName: string;
  dailyVerse: string;
  nextRehearsal: Rehearsal | null;
  attendanceSummary: AttendanceSummary;
  announcements: AnnouncementItem[];
  canManage: boolean;
  isRefreshing: boolean;
  lastUpdated: string | null;
  onRefresh: () => void;
  onOpenNotifications: () => void;
  onSendUpdate: () => void;
  upcomingRehearsalCount: number;
  songs: SongItem[];
  onOpenTab: (tab: Tab) => void;
};
