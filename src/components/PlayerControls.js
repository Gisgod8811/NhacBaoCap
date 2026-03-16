'use client';

import { memo } from 'react';

const ShuffleIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>
);

const PrevIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
);

const PauseIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
);

const NextIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
);

const RepeatIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>
);

const RepeatOneIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.5v4H13z"/></svg>
);

function PlayerControls({
  isPlaying,
  isShuffled,
  repeatMode,
  onPlayPause,
  onNext,
  onPrev,
  onShuffle,
  onRepeat,
}) {
  return (
    <div className="controls">
      <button
        className={`controls__btn ${isShuffled ? 'controls__btn--active' : ''}`}
        onClick={onShuffle}
        title={isShuffled ? 'Shuffle: On' : 'Shuffle: Off'}
        id="btn-shuffle"
      >
        <ShuffleIcon />
      </button>

      <button
        className="controls__btn controls__btn--skip"
        onClick={onPrev}
        title="Previous"
        id="btn-prev"
      >
        <PrevIcon />
      </button>

      <button
        className="controls__btn controls__btn--play"
        onClick={onPlayPause}
        title={isPlaying ? 'Pause' : 'Play'}
        id="btn-play"
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>

      <button
        className="controls__btn controls__btn--skip"
        onClick={onNext}
        title="Next"
        id="btn-next"
      >
        <NextIcon />
      </button>

      <button
        className={`controls__btn ${repeatMode > 0 ? 'controls__btn--active' : ''}`}
        onClick={onRepeat}
        title={repeatMode === 0 ? 'Repeat: Off' : repeatMode === 1 ? 'Repeat: All' : 'Repeat: One'}
        id="btn-repeat"
      >
        {repeatMode === 2 ? <RepeatOneIcon /> : <RepeatIcon />}
      </button>
    </div>
  );
}

export default memo(PlayerControls);
