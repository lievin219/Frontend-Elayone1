import type { CalendarEventCardProps } from './calendarTypes';
import { EventSetlistEditor } from './EventSetlistEditor';
import { useEventSetlist } from './useEventSetlist';

export function CalendarEventSongs({ event, songs, canManage, onSaveSongs }: Pick<CalendarEventCardProps, 'event' | 'songs' | 'canManage' | 'onSaveSongs'>) {
  const setlist = useEventSetlist(event, onSaveSongs);
  const toggleEditor = () => {
    setlist.setEditing((editing) => !editing);
    setlist.setError('');
  };
  const count = event.songs?.length ?? 0;
  return (
    <section className="cal-setlist">
      <header className="cal-block-head">
        <span className="cal-block-title">Setlist{count ? <em>{count}</em> : null}</span>
        {canManage && <button type="button" className="ely-link-btn" onClick={toggleEditor}>
          {setlist.editing ? 'Close' : count ? 'Edit setlist' : 'Add songs'}
        </button>}
      </header>
      {count === 0
        ? <p className="cal-block-empty">{canManage ? 'No songs yet. Add music so the team can prepare.' : 'The music for this event has not been posted yet.'}</p>
        : <ol className="cal-setlist-list">
          {event.songs!.map((song, index) => (
            <li key={song.id}>
              <span className="cal-setlist-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="cal-setlist-title">{song.title}</span>
              {song.key && <span className="cal-setlist-key">{song.key}</span>}
            </li>
          ))}
        </ol>}
      {setlist.editing && <EventSetlistEditor songs={songs} selectedSongIds={setlist.songIds} saving={setlist.saving} error={setlist.error} onChange={setlist.setSongIds} onCancel={setlist.cancel} onSave={setlist.save} />}
    </section>
  );
}
