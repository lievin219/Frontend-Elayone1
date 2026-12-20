import { useState } from 'react';
import { responseLabels } from '../../types';
import type { CalendarEventCardProps } from './calendarTypes';

const ORDER = { YES: 0, MAYBE: 1, NO: 2, PENDING: 3 } as const;
const COLLAPSED_COUNT = 4;

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]!.toUpperCase()).join('');
}

export function EventInviteeList({ invitees }: { invitees: NonNullable<CalendarEventCardProps['event']['invitees']> }) {
  const [expanded, setExpanded] = useState(false);
  const sorted = [...invitees].sort((left, right) => ORDER[left.status] - ORDER[right.status] || left.name.localeCompare(right.name));
  const visible = expanded ? sorted : sorted.slice(0, COLLAPSED_COUNT);
  return (
    <>
      <ul className="cal-people">
        {visible.map((member) => (
          <li key={member.userId} className={`is-${member.status.toLowerCase()}`}>
            <span className="cal-people-avatar" aria-hidden="true">{initials(member.name)}</span>
            <span className="cal-people-name">{member.name}</span>
            <span className="cal-people-status">{responseLabels[member.status].replace(/ · (YES|NO)$/, '')}</span>
          </li>
        ))}
      </ul>
      {sorted.length > COLLAPSED_COUNT && (
        <button type="button" className="ely-link-btn" onClick={() => setExpanded((value) => !value)}>
          {expanded ? 'Show fewer' : `Show all ${sorted.length} people`}
        </button>
      )}
    </>
  );
}
