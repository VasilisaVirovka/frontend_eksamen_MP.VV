
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import trackThumb from "../../assets/home/track_thumb.jpg";
import track1 from "../../assets/home/track1.jpg";
import track2 from "../../assets/home/track2.jpg";

const tracks = [
  {
    id: 1,
    title: "Black Box Funky",
    artist: "Night Club",
    image: trackThumb,
    audio: "/audio/black-box-funky.mp3",
  },
  {
    id: 2,
    title: "Euphoria",
    artist: "Night Club",
    image: track1,
    audio: "/audio/euphoria.mp3",
  },
  {
    id: 3,
    title: "Fashion Red Tape",
    artist: "Night Club",
    image: track2,
    audio: "/audio/fashion-red-tape.mp3",
  },
];

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

export default function MusicPlayer() {
  const audioRef = useRef(null);

  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isShuffle, setIsShuffle] = useState(false);

  const currentTrack = tracks[currentTrackIndex];

  // Play or pause the selected track
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = volume;

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrackIndex, volume]);

  // Reset playback position when changing track
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.currentTime = 0;
    setCurrentTime(0);
    setDuration(0);
  }, [currentTrackIndex]);

  // Update current playback time
  function handleTimeUpdate() {
    if (!audioRef.current) return;

    setCurrentTime(audioRef.current.currentTime);
  }

  // Read the track duration
  function handleLoadedMetadata() {
    if (!audioRef.current) return;

    setDuration(audioRef.current.duration);
  }

  // Play next track
  function playNext() {
    let nextIndex;

    if (isShuffle && tracks.length > 1) {
      do {
        nextIndex = Math.floor(Math.random() * tracks.length);
      } while (nextIndex === currentTrackIndex);
    } else {
      nextIndex = (currentTrackIndex + 1) % tracks.length;
    }

    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
  }

  // Play previous track
  function playPrevious() {
    const previousIndex =
      (currentTrackIndex - 1 + tracks.length) % tracks.length;

    setCurrentTrackIndex(previousIndex);
    setIsPlaying(true);
  }

  // Select a track from the gallery
  function selectTrack(index) {
    if (index === currentTrackIndex) {
      setIsPlaying((previous) => !previous);
      return;
    }

    setCurrentTrackIndex(index);
    setIsPlaying(true);
  }

  // Seek to a selected position
  function handleSeek(event) {
    const newTime = Number(event.target.value);

    if (!audioRef.current) return;

    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  }

  // Change volume
  function handleVolumeChange(event) {
    const newVolume = Number(event.target.value);

    setVolume(newVolume);

    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  }

  return (
    <section className="bg-black px-5 py-12 text-white sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="text-xl font-bold tracking-wider sm:text-3xl">
            NIGHT CLUB TRACK
          </h2>
        </div>

        {/* Audio element */}
        <audio
          ref={audioRef}
          src={currentTrack.audio}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={playNext}
          preload="metadata"
        />

        {/* Main player */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-[1fr_1.2fr] sm:items-center sm:gap-10">

          {/* Track artwork */}
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={currentTrack.image}
              alt={`${currentTrack.title} artwork`}
              fill
              priority
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />

            {/* Play button overlay */}
            <button
              type="button"
              onClick={() => setIsPlaying((previous) => !previous)}
              aria-label={isPlaying ? "Pause track" : "Play track"}
              className="absolute inset-0 flex items-center justify-center bg-black/20 transition hover:bg-black/40"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary)] text-3xl text-white transition hover:scale-110">
                {isPlaying ? "Ⅱ" : "▶"}
              </span>
            </button>
          </div>

          {/* Player controls */}
          <div className="flex flex-col justify-center gap-6">

            {/* Track information */}
            <div>
              <p className="mb-2 text-sm uppercase tracking-widest text-[var(--color-primary)]">
                Now playing
              </p>

              <h3 className="text-2xl font-bold sm:text-3xl">
                {currentTrack.title}
              </h3>

              <p className="mt-1 text-sm text-white/60">
                {currentTrack.artist}
              </p>
            </div>

            {/* Playback controls */}
            <div className="flex items-center justify-center gap-8 sm:justify-start">
              <button
                type="button"
                onClick={playPrevious}
                aria-label="Previous track"
                className="text-2xl transition hover:text-[var(--color-primary)]"
              >
                ⏮
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((previous) => !previous)}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)] text-2xl transition hover:scale-105"
              >
                {isPlaying ? "Ⅱ" : "▶"}
              </button>

              <button
                type="button"
                onClick={playNext}
                aria-label="Next track"
                className="text-2xl transition hover:text-[var(--color-primary)]"
              >
                ⏭
              </button>

              <button
                type="button"
                onClick={() => setIsShuffle((previous) => !previous)}
                aria-label="Toggle shuffle"
                aria-pressed={isShuffle}
                className={`text-xl transition hover:text-[var(--color-primary)] ${
                  isShuffle
                    ? "text-[var(--color-primary)]"
                    : "text-white/60"
                }`}
              >
                🔀
              </button>
            </div>

            {/* Progress bar */}
            <div className="flex flex-col gap-2">
              <input
                type="range"
                min="0"
                max={duration || 0}
                step="0.1"
                value={Math.min(currentTime, duration || 0)}
                onChange={handleSeek}
                aria-label="Track progress"
                className="w-full cursor-pointer accent-[var(--color-primary)]"
              />

              <div className="flex justify-between text-xs text-white/60">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Volume */}
            <div className="flex items-center gap-4">
              <span className="text-sm">Volume</span>

              <span className="text-lg" aria-hidden="true">
                🔊
              </span>

              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolumeChange}
                aria-label="Volume"
                className="w-full max-w-48 cursor-pointer accent-[var(--color-primary)]"
              />
            </div>
          </div>
        </div>

        {/* Track gallery */}
        <div className="mt-12 sm:mt-16">

          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-sm font-bold tracking-widest sm:text-base">
              MORE TRACKS
            </h3>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={playPrevious}
                aria-label="Previous track"
                className="flex h-9 w-9 items-center justify-center border border-white/40 transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]"
              >
                ←
              </button>

              <button
                type="button"
                onClick={playNext}
                aria-label="Next track"
                className="flex h-9 w-9 items-center justify-center border border-white/40 transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]"
              >
                →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-6">
            {tracks.map((track, index) => (
              <button
                key={track.id}
                type="button"
                onClick={() => selectTrack(index)}
                aria-label={`Play ${track.title}`}
                aria-pressed={currentTrackIndex === index}
                className={`group relative overflow-hidden text-left ${
                  currentTrackIndex === index
                    ? "ring-2 ring-[var(--color-primary)]"
                    : ""
                }`}
              >
                <div className="relative aspect-square">
                  <Image
                    src={track.image}
                    alt={`${track.title} artwork`}
                    fill
                    sizes="(max-width: 640px) 33vw, 25vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition group-hover:bg-black/50">
                    <span className="text-2xl text-white">
                      {currentTrackIndex === index && isPlaying
                        ? "Ⅱ"
                        : "▶"}
                    </span>
                  </div>
                </div>

                <div className="bg-white/10 p-2 sm:p-3">
                  <p className="truncate text-xs font-bold sm:text-sm">
                    {track.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
