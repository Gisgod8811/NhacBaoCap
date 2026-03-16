'use client';

import { memo } from 'react';

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '--:--';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function TrackList({ tracks, currentTrackIndex, isPlaying, durations, onTrackSelect }) {
  return (
    <div className="tracklist">
      <div className="tracklist__header">
        <span className="tracklist__label">Tracklist</span>
        <span className="tracklist__count">{tracks.length} tracks</span>
      </div>
      <ul className="tracklist__items">
        {tracks.map((track, index) => {
          const isActive = index === currentTrackIndex;
          const isCurrentlyPlaying = isActive && isPlaying;

          return (
            <li
              key={track.id}
              className={`track-item ${isActive ? 'track-item--active' : ''}`}
              onClick={() => onTrackSelect(index)}
              id={`track-${index}`}
            >
              {isCurrentlyPlaying ? (
                <div className="track-item__equalizer">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              ) : (
                <span className="track-item__index">
                  {String(index + 1).padStart(2, '0')}
                </span>
              )}

              <div className="track-item__info">
                <span className="track-item__name">{track.title}</span>
              </div>

              <span className="track-item__duration">
                {formatTime(durations[index])}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default memo(TrackList);
