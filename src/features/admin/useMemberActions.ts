import { useState } from 'react';
import { deleteUserAccount, updateMemberTeam, updateUserRole } from '../../api';
import type { MinistryTeam } from '../../api';
import type { NoticeSetter, UserState } from './memberTypes';

const choirId = 'elayone-main-choir';

export function useMemberActions([users, setUsers]: UserState, setNotice: NoticeSetter) {
  const [teamUpdatingUserId, setTeamUpdatingUserId] = useState<string | null>(null);
  async function changeRole(userId: string, nextRole: 'MEMBER' | 'LEADER' | 'ADMIN') {
    setNotice(null);
    try {
      const updated = await updateUserRole(userId, nextRole);
      setUsers((current) => current.map((user) => user.id === userId ? { ...user, role: updated.role } : user));
      setNotice({ type: 'success', text: `${updated.name} is now a ${updated.role}.` });
    } catch (error) {
      setNotice({ type: 'error', text: error instanceof Error ? error.message : 'Could not update this role right now.' });
    }
  }
  async function changeMemberTeam(userId: string, ministryTeam: MinistryTeam) {
    setTeamUpdatingUserId(userId);
    try {
      const rejoined = !users.find((user) => user.id === userId)?.memberships.some((membership) => membership.choirId === choirId);
      await updateMemberTeam(userId, choirId, ministryTeam);
      setUsers((current) => current.map((user) => {
        if (user.id !== userId) return user;
        const inMinistry = user.memberships.some((membership) => membership.choirId === choirId);
        return {
          ...user,
          memberships: inMinistry
            ? user.memberships.map((membership) => membership.choirId === choirId ? { ...membership, ministryTeam } : membership)
            : [...user.memberships, { choirId, ministryTeam, availability: 'PENDING' }],
        };
      }));
      setNotice({ type: 'success', text: rejoined ? 'Added back to the ministry. They can now see events and updates.' : 'Team updated.' });
    } catch (error) {
      setNotice({ type: 'error', text: error instanceof Error ? error.message : 'Could not update this team.' });
    } finally { setTeamUpdatingUserId(null); }
  }
  async function removeMember(userId: string) {
    setNotice(null);
    try {
      const name = users.find((user) => user.id === userId)?.name ?? 'The member';
      await deleteUserAccount(userId);
      setUsers((current) => current.filter((user) => user.id !== userId));
      setNotice({ type: 'success', text: `${name}'s account was deleted. They can no longer sign in.` });
    } catch (error) {
      setNotice({ type: 'error', text: error instanceof Error ? error.message : 'Could not delete this account.' });
    }
  }
  return { changeRole, changeMemberTeam, teamUpdatingUserId, removeMember };
}
