"use client";

import { useState, useRef, useCallback } from "react";
import { useCursorContext } from "@/context/cursor-context";
import { FILM_DATA } from "@/config/experience_config/experience";
import QualityBadge from "@/components/ui/badges/quality-badge";
import LetterboxBars from "@/components/ui/overlays/letterbox-bars";
import FilmProgress from "@/components/ui/progress/film-progress";
import FilmInfo from "@/components/ui/overlays/film-info";
import PlayButton from "@/components/ui/animateButtonVideo";

export default function ExperienceFilm() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isBuffering, setIsBuffering] = useState(false);
  const [showPoster, setShowPoster] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const { setVariant, setText } = useCursorContext();

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setIsBuffering(true);
      setShowPoster(false);
      video.play().catch(() => setIsBuffering(false));
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
      setIsBuffering(false);
    }
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    const bar = progressBarRef.current;
    if (!video || !bar || !video.duration) return;
    bar.style.width = `${(video.currentTime / video.duration) * 100}%`;
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    setIsBuffering(false);
    setShowPoster(true);
    const bar = progressBarRef.current;
    if (bar) bar.style.width = "100%";
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    clearHideTimer();
    setControlsVisible(true);
    setVariant("button");
    setText(isPlaying ? "pause" : "play");
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setVariant("default");
    setText("");
    if (isPlaying) {
      clearHideTimer();
      hideTimerRef.current = setTimeout(() => setControlsVisible(false), 2000);
    }
  };

  const showControls = isHovered || !isPlaying || controlsVisible;

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-3xl overflow-hidden cursor-pointer group bg-black"
      style={{ aspectRatio: "16/9" }}
      onClick={togglePlay}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="button"
      aria-label={isPlaying ? "Pause brand film" : "Play brand film"}
      aria-pressed={isPlaying}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && togglePlay()}
    >
      {/* Poster image — shown before first play and after video ends */}
      {showPoster && (
        <img
          src={FILM_DATA.poster}
          alt="Video poster"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Buffering spinner */}
      {isBuffering && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-20">
          <div className="w-10 h-10 border-2 border-brand-primary/30 border-t-brand-primary rounded-full animate-spin" />
        </div>
      )}

      <video
        ref={videoRef}
        src={FILM_DATA.videoSrc}
        className="absolute inset-0 w-full h-full object-cover"
        onTimeUpdate={handleTimeUpdate}
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => setIsBuffering(false)}
        onCanPlay={() => setIsBuffering(false)}
        onSeeked={() => setIsBuffering(false)}
        onEnded={handleVideoEnded}
        onClick={(e) => e.stopPropagation()}
        playsInline
        preload="metadata"
        muted
      />

      <LetterboxBars />
      <QualityBadge />

      <PlayButton visible={!isPlaying && !isBuffering} isHovered={isHovered} />
      <FilmProgress ref={progressBarRef} visible={showControls} />
      <FilmInfo title={FILM_DATA.title} duration={FILM_DATA.duration} visible={showControls} />
    </div>
  );
}