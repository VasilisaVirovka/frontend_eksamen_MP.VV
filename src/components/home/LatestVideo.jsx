
"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import videoPoster from "../../assets/home/video_poster.jpg";
import bottomLine from "../../assets/header/bottom_line.webp";

const videos = [
  {
    id: 1,
    title: "LATEST VIDEO",
    src: "/videoer/video-crowd.mp4",
  },
  {
    id: 2,
    title: "LATEST VIDEO",
    src: "/videoer/video-dj-crowd-2.mp4",
  },
];

function PreviousIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 5L8 12L15 19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function NextIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 5L16 12L9 19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export default function LatestVideo() {
  const videoRef = useRef(null);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const currentVideo = videos[currentVideoIndex];

  function changeVideo(direction) {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }

    setCurrentVideoIndex((previousIndex) => {
      return (
        (previousIndex + direction + videos.length) % videos.length
      );
    });
  }

  return (
    <section className="bg-black px-5 py-12 text-white sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-7 flex flex-col items-center sm:mb-10">
          <h2 className="text-center text-[14px] font-medium tracking-[0.12em] sm:text-[20px]">
            LATEST VIDEO
          </h2>

          {/* Pink decorative image */}
          <Image
            src={bottomLine}
            alt=""
            className="mt-2 w-16 sm:w-24"
          />
        </div>

        {/* Video player */}
        <div className="relative mx-auto w-full max-w-[850px]">
          {/* Pink top-left corner */}
          <div className="absolute left-0 top-0 z-10 h-8 w-8 bg-[var(--color-primary)] [clip-path:polygon(0_0,100%_0,0_100%)] sm:h-12 sm:w-12" />

          {/* Video */}
          <video
            key={currentVideo.id}
            ref={videoRef}
            className="block aspect-video w-full bg-black object-cover"
            controls
            playsInline
            preload="metadata"
            poster={videoPoster.src}
          >
            <source src={currentVideo.src} type="video/mp4" />
            Din browser understøtter ikke videoafspilning.
          </video>

          {/* Pink bottom-right corner */}
          <div className="absolute bottom-0 right-0 z-10 h-8 w-8 bg-[var(--color-primary)] [clip-path:polygon(100%_0,100%_100%,0_100%)] sm:h-12 sm:w-12" />
        </div>

        {/* Navigation */}
        <div className="mt-5 flex items-center justify-center gap-3 sm:mt-7 sm:gap-4">
          {/* Previous button */}
          <button
            type="button"
            onClick={() => changeVideo(-1)}
            aria-label="Previous video"
            className="flex h-9 w-9 items-center justify-center border border-white transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)] sm:h-11 sm:w-11"
          >
            <span className="h-5 w-5 sm:h-6 sm:w-6">
              <PreviousIcon />
            </span>
          </button>

          {/* Video position */}
          <span className="text-[9px] tracking-wider sm:text-[11px]">
            {currentVideoIndex + 1} / {videos.length}
          </span>

          {/* Next button */}
          <button
            type="button"
            onClick={() => changeVideo(1)}
            aria-label="Next video"
            className="flex h-9 w-9 items-center justify-center border border-white transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)] sm:h-11 sm:w-11"
          >
            <span className="h-5 w-5 sm:h-6 sm:w-6">
              <NextIcon />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
