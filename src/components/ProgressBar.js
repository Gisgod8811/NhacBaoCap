'use client';

import { memo, useCallback, useRef } from 'react';

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function ProgressBar({ currentTime, duration, onSeek }) {
  const barRef = useRef(null);

  const handleClick = useCallback((e) => {
    const rect = barRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(pct);
  }, [onSeek]);

  const handleMouseDown = useCallback((e) => {
    const handleMove = (ev) => {
      const rect = barRef.current.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
      onSeek(pct);
    };
    const handleUp = () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', handleUp);
    };
    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseup', handleUp);
    handleClick(e);
  }, [onSeek, handleClick]);

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="progress-section">
      <div
        className="progress-bar"
        ref={barRef}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        id="progress-bar"
      >
        <div
          className="progress-bar__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="progress-time">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
}

export default memo(ProgressBar);
