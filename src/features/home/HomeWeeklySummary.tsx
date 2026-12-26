import type { AttendanceSummary } from '../../api';
import { Icon } from '../../components/WebUI';
import type { Tab } from '../../types';

type HomeWeeklySummaryProps = {
  upcomingRehearsalCount: number;
  attendanceSummary: AttendanceSummary;
  songCount: number;
  onOpenTab: (tab: Tab) => void;
};

export function HomeWeeklySummary({ upcomingRehearsalCount, attendanceSummary, songCount, onOpenTab }: HomeWeeklySummaryProps) {
  return (
    <section className="home-stats" aria-label="At a glance">
      <StatCard icon="calendar-outline" value={String(upcomingRehearsalCount)} label="Upcoming events" foot="On the calendar" onPress={() => onOpenTab('Calendar')} />
      <StatCard icon="stats-chart-outline" value={`${attendanceSummary.rate}`} unit="%" label="Response rate" foot={`${attendanceSummary.total} response${attendanceSummary.total === 1 ? '' : 's'}`} progress={attendanceSummary.rate} onPress={() => onOpenTab('Reports')} />
      <StatCard icon="musical-notes-outline" value={String(songCount)} label="Songs" foot="In the library" onPress={() => onOpenTab('Songs')} />
    </section>
  );
}

function StatCard({ icon, value, unit, label, foot, progress, onPress }: {
  icon: string; value: string; unit?: string; label: string; foot: string; progress?: number; onPress: () => void;
}) {
  return (
    <button type="button" className="home-stat" onClick={onPress}>
      <span className="home-stat-top">
        <span className="home-stat-icon"><Icon name={icon} size={17} /></span>
        <Icon name="arrow-forward" size={14} />
      </span>
      <span className="home-stat-value">{value}{unit && <small>{unit}</small>}</span>
      <span className="home-stat-label">{label}</span>
      {progress !== undefined
        ? <span className="home-stat-bar" aria-hidden="true"><i style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} /></span>
        : <span className="home-stat-foot">{foot}</span>}
      {progress !== undefined && <span className="home-stat-foot">{foot}</span>}
    </button>
  );
}
