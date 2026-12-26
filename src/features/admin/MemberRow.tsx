import type { MinistryTeam } from '../../api';
import { Icon } from '../../components/WebUI';
import { getRoleName } from '../ministryLabels';
import type { useMemberManagement } from './useMemberManagement';

type Management = ReturnType<typeof useMemberManagement>;
type User = Management['users'][number];

const TEAMS: Array<{ value: MinistryTeam; label: string; icon: string }> = [
  { value: 'SINGERS', label: 'Singers', icon: 'musical-notes-outline' },
  { value: 'BAND', label: 'Band', icon: 'audio-lines-outline' },
];

export function MemberRow({ user, management: m }: { user: User; management: Management }) {
  const protectedAdmin = user.role === 'ADMIN';
  const membership = user.memberships.find((item) => item.choirId === 'elayone-main-choir');
  const team = membership?.ministryTeam ?? 'SINGERS';
  const initials = user.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  const resetting = m.resetUserId === user.id;
  const teamBusy = m.teamUpdatingUserId === user.id;
  const confirmThen = (message: string, action: () => void) => { if (window.confirm(message)) action(); };

  return (
    <li className={`adm-person is-${user.role.toLowerCase()}${resetting ? ' is-expanded' : ''}`}>
      <div className="adm-person-main">
        <span className="adm-avatar" aria-hidden="true">{initials || '?'}</span>
        <div className="adm-person-info">
          <div className="adm-person-name">
            <span>{user.name}</span>
            <span className={`adm-role is-${user.role.toLowerCase()}`}>{getRoleName(user.role)}</span>
            {!membership && user.role !== 'ADMIN' && <span className="adm-role is-outside" title="Not linked to the ministry, so they cannot see events, songs or updates.">Not in ministry</span>}
          </div>
          <span className="adm-person-email">{user.email}</span>
        </div>

        {!membership ? (
          <div className="adm-team is-outside" aria-label={`Add ${user.name} back to the ministry`}>
            {TEAMS.map((option) => (
              <button
                key={option.value}
                type="button"
                disabled={teamBusy}
                className="adm-team-btn"
                onClick={() => m.changeMemberTeam(user.id, option.value)}
                aria-label={`Add ${user.name} to the ministry as ${option.label}`}
                title={`Add to the ministry as ${option.label}`}
              >
                <Icon name="person-add-outline" size={13} />
                <span>Add as {option.label}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="adm-team" role="radiogroup" aria-label={`${user.name}'s team`}>
            {TEAMS.map((option) => {
              const active = team === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  disabled={teamBusy || active}
                  className={`adm-team-btn${active ? ' is-active' : ''}`}
                  onClick={() => m.changeMemberTeam(user.id, option.value)}
                  aria-label={`Set ${user.name}'s team to ${option.label}`}
                >
                  <Icon name={option.icon} size={13} />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="adm-person-actions">
          {user.role !== 'ADMIN' && (
            <button type="button" className="adm-action" onClick={() => confirmThen(`Give ${user.name} full admin access?`, () => void m.changeRole(user.id, 'ADMIN'))} title="Make admin">
              <Icon name="shield-checkmark-outline" size={14} /><span>Make admin</span>
            </button>
          )}
          {!protectedAdmin && user.role !== 'MEMBER' && (
            <button type="button" className="adm-action" onClick={() => m.changeRole(user.id, 'MEMBER')} title="Set as member">
              <Icon name="person-outline" size={14} /><span>Set as member</span>
            </button>
          )}
          <button
            type="button"
            className={`adm-action${resetting ? ' is-on' : ''}`}
            onClick={() => { m.setResetUserId(resetting ? null : user.id); m.setResetPassword(''); }}
            aria-expanded={resetting}
            title="Reset password"
          >
            <Icon name="key-outline" size={14} /><span>Password</span>
          </button>
          {!protectedAdmin && (
            <button
              type="button"
              className="adm-action is-danger"
              onClick={() => confirmThen(`Delete ${user.name}'s account?\n\nThis permanently removes them from the database, with their event responses and invitations. They will not be able to sign in. This cannot be undone.`, () => void m.removeMember(user.id))}
              aria-label={`Delete ${user.name}'s account`}
              title="Delete account"
            >
              <Icon name="person-remove-outline" size={14} />
            </button>
          )}
        </div>
      </div>

      {resetting && (
        <form className="adm-reset" onSubmit={(event) => { event.preventDefault(); void m.resetPasswordForUser(user); }}>
          <Icon name="key-outline" size={15} />
          <input
            type="password"
            value={m.resetPassword}
            onChange={(event) => m.setResetPassword(event.currentTarget.value)}
            placeholder={`New password for ${user.name.split(' ')[0]} (8+ characters)`}
            aria-label={`New password for ${user.name}`}
            autoComplete="new-password"
            autoFocus
          />
          <button type="button" className="ely-btn ely-btn-ghost ely-btn-sm" onClick={() => { m.setResetUserId(null); m.setResetPassword(''); }}>Cancel</button>
          <button type="submit" className="ely-btn ely-btn-primary ely-btn-sm" disabled={m.busy}>{m.busy ? 'Saving…' : 'Save password'}</button>
        </form>
      )}
    </li>
  );
}
