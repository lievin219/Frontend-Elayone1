import { ActionButton, Label } from '../../components/WebUI';
import { AdminForm, Field } from '../../components/MinistryComponents';
import { styles } from '../../theme';
import { MemberTeamSelect } from './MemberTeamSelect';
import type { useMemberManagement } from './useMemberManagement';

type Management = ReturnType<typeof useMemberManagement>;

export function MemberAccountForm({ management: m }: { management: Management }) {
  return <AdminForm title="Create a member account" icon="person-add-outline">
    <Label style={styles.adminHelp}>Create the account and choose a temporary password. The backend emails the sign-in link and details after the email service accepts the message.</Label>
    <Field label="MEMBER FULL NAME" value={m.memberName} onChangeText={m.setMemberName} placeholder="Full name" autoCapitalize="words" />
    <Field label="MEMBER EMAIL" value={m.memberEmail} onChangeText={m.setMemberEmail} placeholder="member@example.com" keyboardType="email-address" autoCapitalize="none" />
    <Field label="TEMPORARY PASSWORD" value={m.memberPassword} onChangeText={m.setMemberPassword} placeholder="At least 8 characters" secureTextEntry />
    <div className="member-access-field">
      <Label className="field-label responsive-eyebrow" style={styles.fieldLabel}>MINISTRY ACCESS</Label>
      <div className="adm-team member-access-options" role="radiogroup" aria-label="Ministry access">
        {[{ value: true, label: 'Give access now' }, { value: false, label: 'Add later' }].map((option) => (
          <button
            key={option.label}
            type="button"
            role="radio"
            aria-checked={m.grantAccess === option.value}
            className={`adm-team-btn${m.grantAccess === option.value ? ' is-active' : ''}`}
            onClick={() => m.setGrantAccess(option.value)}
            disabled={m.busy}
          >
            <span>{option.label}</span>
          </button>
        ))}
      </div>
      <p className="member-access-hint">
        {m.grantAccess
          ? 'They can see events, songs and updates as soon as they sign in.'
          : 'They can sign in, but see nothing until you give access from the people list.'}
      </p>
    </div>
    {m.grantAccess && <MemberTeamSelect value={m.memberTeam} onChange={m.setMemberTeam} />}
    <ActionButton style={styles.adminButton} onPress={m.createMember} disabled={m.busy}>
      <Label style={styles.adminButtonText}>{m.busy ? 'Creating account…' : 'Create member account'}</Label>
    </ActionButton>
  </AdminForm>;
}
