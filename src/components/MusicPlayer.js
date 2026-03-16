'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import TrackList from '@/components/TrackList';
import PlayerControls from '@/components/PlayerControls';
import ProgressBar from '@/components/ProgressBar';
import VolumeControl from '@/components/VolumeControl';

const TRACKS = [
  { id: 1, title: 'Băng Cassette Mậu Dịch', src: '/music/Băng Cassette Mậu Dịch.mp3' },
  { id: 2, title: 'Commit Lịch Sử', src: '/music/Commit Lịch Sử.mp3' },
  { id: 3, title: 'Patch_1986', src: '/music/Patch_1986.mp3' },
  { id: 4, title: 'System_Crash', src: '/music/System_Crash.mp3' },
];

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState(0); // 0: off, 1: all, 2: one
  const [durations, setDurations] = useState({});

  const currentTrack = TRACKS[currentTrackIndex];

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      setDurations(prev => ({ ...prev, [currentTrackIndex]: audio.duration }));
    };
    const handleEnded = () => {
      if (repeatMode === 2) {
        audio.currentTime = 0;
        audio.play();
      } else {
        handleNext();
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex, repeatMode, isShuffled]);

  // Play/pause on track change
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = currentTrack.src;
    if (isPlaying) {
      audio.play().catch(() => {});
    }
  }, [currentTrackIndex]);

  // Sync volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Preload durations for all tracks
  useEffect(() => {
    TRACKS.forEach((track, idx) => {
      const tempAudio = new Audio(track.src);
      tempAudio.addEventListener('loadedmetadata', () => {
        setDurations(prev => ({ ...prev, [idx]: tempAudio.duration }));
      });
    });
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, [isPlaying]);

  const handleNext = useCallback(() => {
    if (isShuffled) {
      let next;
      do { next = Math.floor(Math.random() * TRACKS.length); } while (next === currentTrackIndex && TRACKS.length > 1);
      setCurrentTrackIndex(next);
    } else if (repeatMode === 1 || currentTrackIndex < TRACKS.length - 1) {
      setCurrentTrackIndex(prev => (prev + 1) % TRACKS.length);
    } else {
      setIsPlaying(false);
    }
  }, [currentTrackIndex, isShuffled, repeatMode]);

  const handlePrev = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    if (isShuffled) {
      let prev;
      do { prev = Math.floor(Math.random() * TRACKS.length); } while (prev === currentTrackIndex && TRACKS.length > 1);
      setCurrentTrackIndex(prev);
    } else {
      setCurrentTrackIndex(prev => (prev - 1 + TRACKS.length) % TRACKS.length);
    }
  }, [currentTrackIndex, isShuffled]);

  const handleSeek = useCallback((pct) => {
    const audio = audioRef.current;
    if (audio && duration) {
      audio.currentTime = pct * duration;
    }
  }, [duration]);

  const handleVolumeChange = useCallback((val) => {
    setVolume(val);
    setIsMuted(val === 0);
  }, []);

  const handleTrackSelect = useCallback((index) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted(prev => !prev);
  }, []);

  const toggleShuffle = useCallback(() => {
    setIsShuffled(prev => !prev);
  }, []);

  const toggleRepeat = useCallback(() => {
    setRepeatMode(prev => (prev + 1) % 3);
  }, []);

  return (
    <div className="player-wrapper">
      <audio ref={audioRef} preload="metadata" />

      {/* Header */}
      <div className="header">
        <h1 className="header__title">MÃ NGUỒN MỞ</h1>
        <p className="header__subtitle">THỜI BAO CẤP</p>
      </div>

      {/* Album Art */}
      <div className={`album-art ${isPlaying ? 'album-art--playing' : ''}`}>
        <div className="album-art__glow"></div>
        <img
          className="album-art__image"
          src="/album-cover.png"
          alt="Album Cover"
          draggable={false}
        />
        <div className="album-art__overlay"></div>
      </div>

      {/* Track Info */}
      <div className="track-info">
        <h2 className="track-info__title">{currentTrack.title}</h2>
        <p className="track-info__index">
          TRACK {String(currentTrackIndex + 1).padStart(2, '0')} / {String(TRACKS.length).padStart(2, '0')}
        </p>
      </div>

      {/* Progress */}
      <ProgressBar
        currentTime={currentTime}
        duration={duration}
        onSeek={handleSeek}
      />

      {/* Controls */}
      <PlayerControls
        isPlaying={isPlaying}
        isShuffled={isShuffled}
        repeatMode={repeatMode}
        onPlayPause={togglePlay}
        onNext={handleNext}
        onPrev={handlePrev}
        onShuffle={toggleShuffle}
        onRepeat={toggleRepeat}
      />

      {/* Volume */}
      <VolumeControl
        volume={volume}
        isMuted={isMuted}
        onVolumeChange={handleVolumeChange}
        onToggleMute={toggleMute}
      />

      {/* Track List */}
      <TrackList
        tracks={TRACKS}
        currentTrackIndex={currentTrackIndex}
        isPlaying={isPlaying}
        durations={durations}
        onTrackSelect={handleTrackSelect}
      />
    </div>
  );
}
