import { HomeHero } from './home/HomeHero';
import { HomeUpdatesCard } from './home/HomeUpdatesCard';
import { HomeWeeklySummary } from './home/HomeWeeklySummary';
import { HomeQuickAccess } from './home/HomeQuickAccess';
import { CalendarHero } from './calendar/CalendarHero';
import type { HomeDashboardProps } from './home/types';

export function HomeDashboard(props: HomeDashboardProps) {
  return (
    <div className="home">
      <HomeHero
        formattedDate={props.formattedDate}
        formattedTime={props.formattedTime}
        welcomeName={props.welcomeName}
        dailyVerse={props.dailyVerse}
      />
      <div className="home-main">
        <CalendarHero
          nextEvent={props.nextRehearsal}
          canManage={props.canManage}
          response={props.nextRehearsal?.myStatus ?? 'PENDING'}
          onShowEvent={() => props.onOpenTab('Calendar')}
          actionLabel="Open in calendar"
        />
        <HomeUpdatesCard
          announcements={props.announcements}
          isRefreshing={props.isRefreshing}
          lastUpdated={props.lastUpdated}
          onRefresh={props.onRefresh}
          onOpenNotifications={props.onOpenNotifications}
        />
      </div>
      <HomeWeeklySummary
        upcomingRehearsalCount={props.upcomingRehearsalCount}
        attendanceSummary={props.attendanceSummary}
        songCount={props.songs.length}
        onOpenTab={props.onOpenTab}
      />
      <HomeQuickAccess
        canManage={props.canManage}
        onOpenTab={props.onOpenTab}
        onSendUpdate={props.onSendUpdate}
        onOpenNotifications={props.onOpenNotifications}
      />
    </div>
  );
}
