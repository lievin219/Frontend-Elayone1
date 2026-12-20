import { useMemo, useState } from 'react';
import { Icon, Spinner } from '../../components/WebUI';
import type { useMemberManagement } from './useMemberManagement';
import { MemberRow } from './MemberRow';

type Management = ReturnType<typeof useMemberManagement>;
type RoleFilter = 'ALL' | 'ADMIN' | 'LEADER' | 'MEMBER';

const FILTERS: Array<{ key: RoleFilter; label: string }> = [
  { key: 'ALL', label: 'Everyone' },
  { key: 'ADMIN', label: 'Admins' },
  { key: 'LEADER', label: 'Leaders' },
  { key: 'MEMBER', label: 'Members' },
];

export function MemberDirectory({ management }: { management: Management }) {
  const { users, usersLoading, usersError, refreshUsers } = management;
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('ALL');
  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return users
      .filter((user) => (!query || user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query)) && (roleFilter === 'ALL' || user.role === roleFilter))
      .sort((left, right) => left.name.localeCompare(right.name));
  }, [users, search, roleFilter]);

  return (
    <section className="adm-card adm-directory" aria-label="Ministry people">
      <header className="adm-card-head">
        <div>
          <span className="ely-eyebrow">Directory</span>
          <h2 className="adm-card-title">Ministry people <span>{users.length}</span></h2>
        </div>
        <button type="button" className="ely-icon-btn" onClick={refreshUsers} disabled={usersLoading} aria-label="Refresh member list" title="Refresh">
          {usersLoading ? <Spinner size="small" /> : <Icon name="refresh-outline" size={16} />}
        </button>
      </header>

      {!usersError && users.length > 0 && (
        <div className="adm-toolbar">
          <label className="adm-search">
            <Icon name="search-outline" size={16} />
            <input value={search} onChange={(event) => setSearch(event.currentTarget.value)} placeholder="Search by name or email" aria-label="Search registered users" />
            {search && <button type="button" className="adm-search-clear" onClick={() => setSearch('')} aria-label="Clear search"><Icon name="close" size={14} /></button>}
          </label>
          <div className="adm-filters" role="group" aria-label="Filter users by role">
            {FILTERS.map((filter) => {
              const count = filter.key === 'ALL' ? users.length : users.filter((user) => user.role === filter.key).length;
              return (
                <button key={filter.key} type="button" className={`adm-filter${roleFilter === filter.key ? ' is-active' : ''}`} onClick={() => setRoleFilter(filter.key)} aria-pressed={roleFilter === filter.key}>
                  {filter.label}<em>{count}</em>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {usersLoading && users.length === 0
        ? <div className="adm-state"><Spinner /> Loading people…</div>
        : usersError
          ? <div className="ely-notice is-error"><Icon name="information-circle-outline" size={16} /><span>{usersError}</span><button type="button" className="ely-link-btn" onClick={refreshUsers}>Try again</button></div>
          : users.length === 0
            ? <p className="adm-state">No registered users yet.</p>
            : filteredUsers.length === 0
              ? <div className="adm-state">No people match this search. <button type="button" className="ely-link-btn" onClick={() => { setSearch(''); setRoleFilter('ALL'); }}>Clear filters</button></div>
              : <ul className="adm-people">{filteredUsers.map((user) => <MemberRow key={user.id} user={user} management={management} />)}</ul>}
    </section>
  );
}
