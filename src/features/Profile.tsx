import { Box } from '../components/WebUI';
import type { MinistryTeam, Role } from '../api';
import type { MinistryAvailability } from '../types';
import { ProfileAttendance } from './profile/ProfileAttendance';
import { ProfileOverview } from './profile/ProfileOverview';
import { ProfilePasswordForm } from './profile/ProfilePasswordForm';
import { getRoleName } from './ministryLabels';

type ProfileProps = {
  memberName: string;
  email: string;
  role: Role;
  team: MinistryTeam | null;
  availability: MinistryAvailability | null;
  memberUserId: string;
};

export function Profile({ memberName, email, role, team, availability, memberUserId }: ProfileProps) {
  return (
    <Box className="profile-page">
      <header className="page-header">
        <div>
          <span className="ely-eyebrow">Elayone · Profile</span>
          <h1 className="ely-title">Your profile</h1>
          <p className="ely-subtitle">Your account, team and attendance at a glance.</p>
        </div>
      </header>
      <ProfileOverview
        memberName={memberName}
        email={email}
        roleLabel={getRoleName(role)}
        team={team}
        availability={availability}
      />
      <ProfileAttendance memberUserId={memberUserId} />
      <ProfilePasswordForm />
    </Box>
  );
}
