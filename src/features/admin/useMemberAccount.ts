import { useState } from 'react';
import { createMemberAccount } from '../../api';
import type { MinistryTeam } from '../../api';
import type { BusyState, NoticeSetter } from './memberTypes';
import type { useMemberDirectory } from './useMemberDirectory';

type Directory = ReturnType<typeof useMemberDirectory>;

export function useMemberAccount(directory: Directory, setNotice: NoticeSetter, setBusy: BusyState[1]) {
  const [memberName, setMemberName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [memberPassword, setMemberPassword] = useState('');
  const [memberTeam, setMemberTeam] = useState<MinistryTeam>('SINGERS');
  const [grantAccess, setGrantAccess] = useState(true);

  async function createMember() {
    if (memberName.trim().length < 2) return setNotice({ type: 'error', text: 'Please enter the member’s full name (at least 2 characters).' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(memberEmail.trim())) return setNotice({ type: 'error', text: 'Please enter a valid email address for the member.' });
    if (memberPassword.length < 8) return setNotice({ type: 'error', text: 'The temporary password must be at least 8 characters.' });
    setBusy(true);
    setNotice(null);
    try {
      const user = await createMemberAccount({ name: memberName.trim(), email: memberEmail.trim(), password: memberPassword, ministryTeam: memberTeam, grantAccess });
      directory.addUser(user);
      setMemberName(''); setMemberEmail(''); setMemberPassword(''); setMemberTeam('SINGERS'); setGrantAccess(true);
      const accessNote = grantAccess ? '' : ' They have no ministry access yet: they can sign in but will not see events until you choose Add as Singers or Add as Band in the list.';
      setNotice(user.emailSent
        ? { type: 'success', text: `Account created. The email provider accepted the sign-in details for ${user.email}; ask them to check their inbox and spam folder.${accessNote}` }
        : { type: 'error', text: `Account created for ${user.email}, but this server did not confirm an email was sent. Check that the backend is redeployed with email support and that its email-provider settings are configured.` });
    } catch (error) {
      setNotice({ type: 'error', text: error instanceof Error ? error.message : 'We could not create the account. Please try again.' });
    } finally { setBusy(false); }
  }
  return { memberName, setMemberName, memberEmail, setMemberEmail, memberPassword, setMemberPassword, memberTeam, setMemberTeam, grantAccess, setGrantAccess, createMember };
}
