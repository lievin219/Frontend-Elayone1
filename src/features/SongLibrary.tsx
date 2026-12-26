import { Alert, Label, TextField, ActionButton, Box, Icon } from '../components/WebUI';
import React, { useEffect, useRef, useState } from 'react';
import { COLORS, styles } from '../theme';
import type { SongItem } from '../types';

function formatPlaybackTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainingSeconds}`;
}

export function SongLibrary({ songs: songList }: { songs: SongItem[] }) {
  const [activeSong, setActiveSong] = useState<string | null>(null);
  const [playingSongKeys, setPlayingSongKeys] = useState<string[]>([]);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [playbackDuration, setPlaybackDuration] = useState(0);
  const [songQuery, setSongQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const soundRefs = useRef(new Map<string, HTMLAudioElement>());
  const playingSongKeysRef = useRef(new Set<string>());
  const activeSongRef = useRef<string | null>(null);

  useEffect(() => () => {
    soundRefs.current.forEach((audio) => {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    });
    soundRefs.current.clear();
    playingSongKeysRef.current.clear();
  }, []);

  async function toggleSong(song: SongItem) {
    if (!song.previewUrl) {
      Alert.alert('No preview available', 'This song does not have a preview link yet.');
      return;
    }

    const songKey = song.id ?? song.title;
    const currentAudio = soundRefs.current.get(songKey);

    if (currentAudio && playingSongKeysRef.current.has(songKey)) {
      currentAudio.pause();
      playingSongKeysRef.current.delete(songKey);
      setPlayingSongKeys([...playingSongKeysRef.current]);
      return;
    }

    if (!playingSongKeysRef.current.has(songKey) && playingSongKeysRef.current.size >= 2) {
      Alert.alert('Two previews are already playing', 'Pause one of the playing songs before starting another.');
      return;
    }

    try {
      const audio = currentAudio ?? new window.Audio(song.previewUrl);
      soundRefs.current.set(songKey, audio);
      activeSongRef.current = songKey;
      setActiveSong(songKey);
      setPlaybackTime(audio.currentTime);
      setPlaybackDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      audio.ontimeupdate = () => {
        if (activeSongRef.current === songKey) setPlaybackTime(audio.currentTime);
      };
      audio.ondurationchange = () => {
        if (activeSongRef.current === songKey) {
          setPlaybackDuration(audio.duration);
        }
      };
      audio.onended = () => {
        if (soundRefs.current.get(songKey) === audio) {
          playingSongKeysRef.current.delete(songKey);
          setPlayingSongKeys([...playingSongKeysRef.current]);
          audio.currentTime = 0;
        }
        if (songKey === activeSongRef.current) {
          setPlaybackTime(0);
        }
      };
      playingSongKeysRef.current.add(songKey);
      setPlayingSongKeys([...playingSongKeysRef.current]);
      await audio.play();
    } catch {
      const playbackWasStillRequested = playingSongKeysRef.current.has(songKey);
      playingSongKeysRef.current.delete(songKey);
      setPlayingSongKeys([...playingSongKeysRef.current]);
      if (playbackWasStillRequested) {
        Alert.alert('Playback unavailable', 'This song preview could not be played right now.');
      }
    }
  }

  const featuredSong = songList[0] ?? null;
  const currentSong = songList.find((song) => (song.id ?? song.title) === activeSong) ?? null;
  const playerSong = currentSong ?? featuredSong;
  const statuses = Array.from(new Set(songList.map((song) => statusLabel(song.status))));
  const filteredSongs = songList.filter((song) => {
    if (statusFilter !== 'ALL' && statusLabel(song.status) !== statusFilter) return false;
    const q = songQuery.trim().toLowerCase();
    if (!q) return true;
    return `${song.title} ${song.key ?? ''} ${song.status}`.toLowerCase().includes(q);
  });
  return (
    <Box className="song-library">
        <header className="songs-header">
          <div>
            <span className="ely-eyebrow">Elayone · Music</span>
            <h1 className="ely-title">Song library</h1>
            <p className="ely-subtitle">Search songs, check their key and listen to a preview before rehearsal.</p>
          </div>
          <div className="songs-stats">
            <span><strong>{songList.length}</strong> {songList.length === 1 ? 'song' : 'songs'}</span>
            {statuses.map((status) => <span key={status} className={`songs-stat is-${statusTone(status)}`}><i aria-hidden="true" /><strong>{songList.filter((song) => statusLabel(song.status) === status).length}</strong> {status}</span>)}
          </div>
        </header>
        <div className="songs-toolbar">
          <Box className="song-search" style={styles.songSearchWrap}>
            <Icon name="search-outline" size={18} color={COLORS.muted} />
            <TextField value={songQuery} onChangeText={setSongQuery} placeholder="Search by title, key or status" placeholderTextColor={COLORS.muted} style={styles.songSearchInput} accessibilityLabel="Search songs" />
          </Box>
          {statuses.length > 1 && <div className="adm-filters" role="group" aria-label="Filter songs by status">
            {['ALL', ...statuses].map((status) => (
              <button key={status} type="button" className={`adm-filter${statusFilter === status ? ' is-active' : ''}`} aria-pressed={statusFilter === status} onClick={() => setStatusFilter(status)}>
                {status === 'ALL' ? 'All' : status}
              </button>
            ))}
          </div>}
        </div>
          {playerSong && (
            <Box className="song-player">
              <Box className="song-player-art" aria-hidden="true">
                <Box className="song-player-record" />
                <Label className="song-player-art-label">ELAYONE<br />SINGERS</Label>
                <Label className="song-player-art-index">SIDE A · {String(songList.indexOf(playerSong) + 1).padStart(2, '0')}</Label>
              </Box>
              <Box className="song-player-details">
                <Label className="song-player-eyebrow">{playingSongKeys.includes(activeSong ?? '') ? 'NOW PLAYING' : activeSong ? 'PAUSED' : 'A SONG FOR THE JOURNEY'}</Label>
                <Label className="song-player-title">{playerSong.title}</Label>
                <Label className="song-player-meta">Key {playerSong.key ?? 'not set'} <span>·</span> {statusLabel(playerSong.status)}</Label>
                <Box className={`song-waveform${playingSongKeys.includes(activeSong ?? '') ? ' is-playing' : ''}`} aria-hidden="true">
                  {Array.from({ length: 18 }, (_, index) => <span key={index} />)}
                </Box>
              </Box>
              <Box className="song-player-controls">
                <ActionButton
                  className="song-main-play"
                  onPress={() => toggleSong(playerSong)}
                  accessibilityLabel={`${playingSongKeys.includes(playerSong.id ?? playerSong.title) ? 'Pause' : 'Play'} ${playerSong.title}`}
                >
                  <Icon name={playingSongKeys.includes(playerSong.id ?? playerSong.title) ? 'pause-circle-outline' : 'play-circle-outline'} size={27} color="#171513" />
                </ActionButton>
                <Box className="song-timeline">
                  <input
                    aria-label={`Seek ${playerSong.title}`}
                    type="range"
                    min={0}
                    max={Number.isFinite(playbackDuration) ? playbackDuration : 0}
                    step={0.1}
                    value={Math.min(playbackTime, playbackDuration || 0)}
                    disabled={!activeSong || !playbackDuration}
                    onChange={(event) => {
                      const nextTime = Number(event.currentTarget.value);
                      const audio = activeSong ? soundRefs.current.get(activeSong) : undefined;
                      if (audio) audio.currentTime = nextTime;
                      setPlaybackTime(nextTime);
                    }}
                  />
                  <Box className="song-time-labels">
                    <Label>{formatPlaybackTime(playbackTime)}</Label>
                    <Label>{formatPlaybackTime(playbackDuration)}</Label>
                  </Box>
                </Box>
              </Box>
            </Box>
          )}
          <Box className="song-list-heading">
            <Label>IN THE LIBRARY</Label>
            <Label>{filteredSongs.length === songList.length ? `${songList.length} ${songList.length === 1 ? 'SONG' : 'SONGS'}` : `${filteredSongs.length} OF ${songList.length}`}</Label>
          </Box>
          {filteredSongs.length === 0 ? (
            <Box style={styles.emptyState}>
              <Label style={styles.emptyStateTitle}>No songs found</Label>
              <Label style={styles.emptyStateText}>Try a different title, key or status.</Label>
            </Box>
          ) : filteredSongs.map((song) => (
            <Box key={song.title + (song.id ?? '')} className={`song-row${playingSongKeys.includes(song.id ?? song.title) ? ' is-active' : ''}`}>
              <Box className="song-row-main">
                <Box className="song-row-art" aria-hidden="true">
                  <Label>{String(songList.indexOf(song) + 1).padStart(2, '0')}</Label>
                </Box>
                <Box className="song-row-info">
                  <Label className="song-title">{song.title}</Label>
                  <span className="songs-row-tags">
                    <span className="cal-setlist-key" title="Key">{song.key ?? '—'}</span>
                    <span className={`songs-status is-${statusTone(song.status)}`}>{statusLabel(song.status)}</span>
                    {song.notes && <span className="songs-note">{song.notes}</span>}
                  </span>
                </Box>
              </Box>
              <ActionButton onPress={() => toggleSong(song)} accessibilityLabel={`${playingSongKeys.includes(song.id ?? song.title) ? 'Pause' : 'Play'} ${song.title}`}>
                <Icon name={playingSongKeys.includes(song.id ?? song.title) ? 'pause-circle-outline' : 'play-circle-outline'} size={24} color={COLORS.ink} />
              </ActionButton>
            </Box>
          ))}
    </Box>
  );
}

/** Status values vary (READY, LEARN, LEARNING, NEW); show them in friendly words. */
function statusLabel(status: string) {
  const value = status.toUpperCase();
  if (value === 'READY') return 'Ready';
  if (value === 'LEARN' || value === 'LEARNING') return 'Learning';
  if (value === 'NEW') return 'New';
  return value.charAt(0) + value.slice(1).toLowerCase();
}

function statusTone(status: string) {
  const value = status.toUpperCase();
  if (value === 'READY') return 'ready';
  if (value === 'LEARN' || value === 'LEARNING') return 'learning';
  return 'new';
}
