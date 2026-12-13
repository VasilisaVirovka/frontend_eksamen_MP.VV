
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import pinkLine from "../../assets/header/pink_line.svg";

import trackThumb from "../../assets/home/track_thumb.jpg";
import track1 from "../../assets/home/track1.jpg";
import track2 from "../../assets/home/track2.jpg";
import track4 from "../../assets/home/track4.jpg";
import track5 from "../../assets/home/track5.jpg";

const tracks = [
  {
    id: 1,
    title: "YOU BELONG WITH ME 2",
    image: trackThumb,
    audio: "/audio/black-box-funky.mp3",
  },
  {
    id: 2,
    title: "EUPHORIA",
    image: track1,
    audio: "/audio/euphoria.mp3",
  },
  {
    id: 3,
    title: "FASHION RED TAPE",
    image: track2,
    audio: "/audio/fashion-red-tape.mp3",
  },
  {
    id: 4,
    title: "TRACK 4",
    image: track4,
    audio: null,
  },
  {
    id: 5,
    title: "TRACK 5",
    image: track5,
    audio: null,
  },
];

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function PreviousIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 5H4V19H6V5Z" />
      <path d="M20 5L9 12L20 19V5Z" />
    </svg>
  );
}

function NextIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 5H20V19H18V5Z" />
      <path d="M4 5L15 12L4 19V5Z" />
    </svg>
  );
}

function PlayIcon({ playing = false }) {
  return playing ? (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 4.5C7 3.7 7.9 3.2 8.6 3.6L19 10.1C19.7 10.5 19.7 11.5 19 11.9L8.6 18.4C7.9 18.8 7 18.3 7 17.5V4.5Z" />
    </svg>
  );
}

function ShuffleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16 3H21V8M21 3L14 10M4 7H6C10 7 14 17 18 17H21M17 14L21 17L17 20M4 17H6C7.4 17 8.6 15.9 9.7 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VolumeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 10V14H8L13 18V6L8 10H4Z"
        fill="currentColor"
      />
      <path
        d="M16 9C17.7 10.7 17.7 13.3 16 15M18.5 6.5C21.5 9.5 21.5 14.5 18.5 17.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowLeft() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 5L8 12L15 19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 5L16 12L9 19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  );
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

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = volume;

    if (isPlaying && currentTrack.audio) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrackIndex, volume]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.currentTime = 0;
    setCurrentTime(0);
    setDuration(0);
  }, [currentTrackIndex]);

  function handleTimeUpdate() {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  }

  function handleLoadedMetadata() {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  }

  function selectTrack(index) {
    if (!tracks[index].audio) return;

    setCurrentTrackIndex(index);
    setIsPlaying(true);
  }

  function getPlayableTracks() {
    return tracks
      .map((track, index) => (track.audio ? index : null))
      .filter((index) => index !== null);
  }

  function playNext() {
    const playableTracks = getPlayableTracks();
    const currentPosition = playableTracks.indexOf(currentTrackIndex);

    let nextPosition;

    if (isShuffle && playableTracks.length > 1) {
      do {
        nextPosition = Math.floor(Math.random() * playableTracks.length);
      } while (nextPosition === currentPosition);
    } else {
      nextPosition = (currentPosition + 1) % playableTracks.length;
    }

    setCurrentTrackIndex(playableTracks[nextPosition]);
    setIsPlaying(true);
  }

  function playPrevious() {
    const playableTracks = getPlayableTracks();
    const currentPosition = playableTracks.indexOf(currentTrackIndex);

    const previousPosition =
      (currentPosition - 1 + playableTracks.length) %
      playableTracks.length;

    setCurrentTrackIndex(playableTracks[previousPosition]);
    setIsPlaying(true);
  }

  function handleSeek(event) {
    const newTime = Number(event.target.value);

    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  }

  function handleVolumeChange(event) {
    const newVolume = Number(event.target.value);

    setVolume(newVolume);

    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  }

  return (
    <section className="bg-black px-5 pb-12 pt-9 text-white sm:px-8 sm:pb-20 sm:pt-14">
      <div className="mx-auto max-w-[1200px]">

       
{/* Heading */}
<div className="mb-8 flex flex-col items-center sm:mb-12">
  <h2 className="text-center text-[12px] font-medium tracking-[0.12em] sm:text-[17px]">
    NIGHT CLUB TRACK
  </h2>

  <Image
    src={pinkLine}
    alt=""
    className="mt-2 h-auto w-[130px] object-contain"
  />
</div>


        {/* Audio */}
        <audio
          ref={audioRef}
          src={currentTrack.audio || undefined}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={playNext}
          preload="metadata"
        />

        {/* Desktop player */}
        <div className="mx-auto hidden max-w-[1000px] grid-cols-[150px_1fr] items-center gap-6 sm:grid">

          {/* Cover image */}
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={currentTrack.image}
              alt={currentTrack.title}
              fill
              sizes="150px"
              className="object-cover"
            />
          </div>

          {/* Controls */}
          <div className="flex min-w-0 flex-col justify-center">

            <p className="mb-5 text-[11px] font-medium">
              {currentTrack.title}
            </p>

            {/* Progress */}
            <input
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={Math.min(currentTime, duration || 0)}
              onChange={handleSeek}
              aria-label="Track progress"
              className="music-range h-[3px] w-full cursor-pointer"
            />

            <div className="mt-3 text-[9px]">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>

            {/* Controls and volume */}
            <div className="mt-5 flex items-center justify-between">

              <div className="flex items-center gap-5">

                <button
                  type="button"
                  onClick={playPrevious}
                  aria-label="Previous track"
                  className="h-4 w-4 transition hover:text-[var(--color-primary)]"
                >
                  <PreviousIcon />
                </button>

                <button
                  type="button"
                  onClick={() => setIsPlaying((previous) => !previous)}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white p-[6px] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                >
                  <PlayIcon playing={isPlaying} />
                </button>

                <button
                  type="button"
                  onClick={playNext}
                  aria-label="Next track"
                  className="h-4 w-4 transition hover:text-[var(--color-primary)]"
                >
                  <NextIcon />
                </button>

                <button
                  type="button"
                  onClick={() => setIsShuffle((previous) => !previous)}
                  aria-label="Toggle shuffle"
                  aria-pressed={isShuffle}
                  className={`h-4 w-4 transition hover:text-[var(--color-primary)] ${
                    isShuffle ? "text-[var(--color-primary)]" : ""
                  }`}
                >
                  <ShuffleIcon />
                </button>
              </div>

              {/* Volume */}
              <div className="flex items-center gap-3">
                <span className="h-4 w-4">
                  <VolumeIcon />
                </span>

                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  aria-label="Volume"
                  className="music-range h-[3px] w-24 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile player controls */}
        <div className="mx-auto max-w-[360px] sm:hidden">

          <p className="mb-5 text-center text-[8px] font-medium">
            {currentTrack.title}
          </p>

          {/* Progress */}
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={Math.min(currentTime, duration || 0)}
            onChange={handleSeek}
            aria-label="Track progress"
            className="music-range h-[2px] w-full cursor-pointer"
          />

          <div className="mt-2 text-center text-[7px]">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>

          {/* Playback controls */}
          <div className="mt-5 flex items-center justify-center gap-4">

            <button
              type="button"
              onClick={playPrevious}
              aria-label="Previous track"
              className="h-[13px] w-[13px]"
            >
              <PreviousIcon />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((previous) => !previous)}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white p-[5px]"
            >
              <PlayIcon playing={isPlaying} />
            </button>

            <button
              type="button"
              onClick={playNext}
              aria-label="Next track"
              className="h-[13px] w-[13px]"
            >
              <NextIcon />
            </button>

            <button
              type="button"
              onClick={() => setIsShuffle((previous) => !previous)}
              aria-label="Toggle shuffle"
              className={`h-[13px] w-[13px] ${
                isShuffle ? "text-[var(--color-primary)]" : ""
              }`}
            >
              <ShuffleIcon />
            </button>
          </div>

          {/* Volume */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="h-4 w-4">
              <VolumeIcon />
            </span>

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              aria-label="Volume"
              className="music-range h-[2px] w-20 cursor-pointer"
            />
          </div>
        </div>

        {/* Mobile main image */}
        <div className="relative mx-auto mt-6 aspect-[1.35/1] w-full max-w-[360px] overflow-hidden sm:hidden">

          <Image
            src={currentTrack.image}
            alt={currentTrack.title}
            fill
            sizes="100vw"
            className="object-cover"
          />

          {/* Pink corners */}
          <div className="absolute left-0 top-0 h-5 w-5 bg-[var(--color-primary)] [clip-path:polygon(0_0,100%_0,0_100%)]" />

          <div className="absolute bottom-0 right-0 h-8 w-8 bg-[var(--color-primary)] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />

          {/* Play button */}
          <button
            type="button"
            onClick={() => setIsPlaying((previous) => !previous)}
            aria-label={isPlaying ? "Pause track" : "Play track"}
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--color-primary)] bg-black/40 p-1 text-[var(--color-primary)]">
              <PlayIcon playing={isPlaying} />
            </span>
          </button>

          {/* Image title */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/75 px-3 py-2 text-center text-[7px] uppercase">
            {currentTrack.title}
          </div>
        </div>

        {/* Mobile navigation arrows */}
        <div className="mt-6 flex items-center justify-center gap-3 sm:hidden">

          <button
            type="button"
            onClick={playPrevious}
            aria-label="Previous track"
            className="flex h-7 w-7 items-center justify-center border border-white transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <ArrowLeft />
          </button>

          <button
            type="button"
            onClick={playNext}
            aria-label="Next track"
            className="flex h-7 w-7 items-center justify-center border border-white transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <ArrowRight />
          </button>
        </div>

        {/* Desktop gallery */}
        <div className="mx-auto mt-12 hidden max-w-[1100px] items-center gap-5 sm:flex">

          {/* Previous arrow */}
          <button
            type="button"
            onClick={playPrevious}
            aria-label="Previous track"
            className="flex h-7 w-7 shrink-0 items-center justify-center border border-white transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <ArrowLeft />
          </button>

          {/* Five images in one row */}
          <div className="grid min-w-0 flex-1 grid-cols-5 gap-4">

            {tracks.map((track, index) => (
              <button
                key={track.id}
                type="button"
                onClick={() => selectTrack(index)}
                disabled={!track.audio}
                aria-label={
                  track.audio
                    ? `Play ${track.title}`
                    : `${track.title} - no audio available`
                }
                aria-pressed={currentTrackIndex === index}
                className={`group relative min-w-0 overflow-hidden ${
                  currentTrackIndex === index
                    ? "ring-2 ring-[var(--color-primary)]"
                    : ""
                }`}
              >
                <div className="relative aspect-square">
                  <Image
                    src={track.image}
                    alt={track.title}
                    fill
                    sizes="(max-width: 900px) 18vw, 200px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />

                  {track.audio && currentTrackIndex === index && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--color-primary)] bg-black/50 p-1 text-[var(--color-primary)]">
                        <PlayIcon playing={isPlaying} />
                      </span>
                    </div>
                  )}
                </div>

                {currentTrackIndex === index && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black/75 px-1 py-2 text-center text-[8px]">
                    YOU BELONG...
                  </div>
                )}
              </button>
            ))}

          </div>

          {/* Next arrow */}
          <button
            type="button"
            onClick={playNext}
            aria-label="Next track"
            className="flex h-7 w-7 shrink-0 items-center justify-center border border-white transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <ArrowRight />
          </button>
        </div>
      </div>

      <style jsx>{`
        .music-range {
          appearance: none;
          -webkit-appearance: none;
          background: var(--color-primary);
          outline: none;
        }

        .music-range::-webkit-slider-thumb {
          appearance: none;
          -webkit-appearance: none;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
        }

        .music-range::-moz-range-thumb {
          width: 8px;
          height: 8px;
          border: none;
          border-radius: 50%;
          background: white;
          cursor: pointer;
        }

        .music-range::-moz-range-track {
          height: 2px;
          background: var(--color-primary);
        }
      `}</style>
    </section>
  );
}
