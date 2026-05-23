"use client";

import { useState, useRef, useCallback } from "react";
import { useCursorContext } from "@/context/cursor-context";
import { FILM_DATA } from "@/config/experience_config/experience";
import FilmParticles from "./film-particles";
import QualityBadge from "@/components/ui/badges/quality-badge";
import FilmGrain from "@/components/ui/overlays/film-grain";
import LetterboxBars from "@/components/ui/overlays/letterbox-bars";
import FilmProgress from "@/components/ui/progress/film-progress";
import FilmInfo from "@/components/ui/overlays/film-info";
import PlayButton from "@/components/ui/animateButtonVideo";

export default function ExperienceFilm() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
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
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress(video.currentTime / video.duration);
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    setProgress(1);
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
      hideTimerRef.current = setTimeout(() => {
        setControlsVisible(false);
      }, 2000);
    }
  };

  const showControls = isHovered || !isPlaying || controlsVisible;

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-3xl overflow-hidden cursor-pointer group"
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
      {/* Loading spinner */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-brand-void/80 z-20">
          <div className="w-10 h-10 border-2 border-brand-primary/30 border-t-brand-primary rounded-full animate-spin" />
        </div>
      )}

      <video
        ref={videoRef}
        src={FILM_DATA.videoSrc}
        poster={FILM_DATA.poster}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ willChange: "transform" }}
        onTimeUpdate={handleTimeUpdate}
        onCanPlay={() => setIsLoaded(true)}
        onLoadedData={() => setIsLoaded(true)}
        onEnded={handleVideoEnded}
        onClick={(e) => e.stopPropagation()}
        playsInline
        preload="metadata"
        muted
        crossOrigin="anonymous"
        disableRemotePlayback
      />

      <FilmParticles />
      <LetterboxBars />
      <FilmGrain />
      <QualityBadge />

      <PlayButton visible={!isPlaying && isLoaded} isHovered={isHovered} />
      <FilmProgress progress={progress} visible={showControls} />
      <FilmInfo
        title={FILM_DATA.title}
        duration={FILM_DATA.duration}
        visible={showControls}
      />
    </div>
  );
}
