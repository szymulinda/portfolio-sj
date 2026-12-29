"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  VIDEO_POSTER,
  VIDEO_URL,
  VIDEO_URL_VERTICAL,
  ZLECENIA_COPY,
} from "@/lib/zlecenia-config";
import { trackBudowlane } from "@/lib/budowlane-analytics";
import { SpeakerIcon } from "@/components/zlecenia/ZleceniaIcons";

type ZleceniaVideoProps = {
  variant: "main" | "film";
  strona: string;
};

export function ZleceniaVideo({ variant, strona }: ZleceniaVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackedRef = useRef({ p25: false, p50: false, p75: false, end: false });
  const [unmuted, setUnmuted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const hasVideo = VIDEO_URL.trim().length > 0;
  const activeVideoSrc =
    isMobile && VIDEO_URL_VERTICAL.trim().length > 0
      ? VIDEO_URL_VERTICAL
      : VIDEO_URL;

  function handleUnmute() {
    if (!hasVideo) return;
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.muted = false;
    video.loop = false;
    video.controls = true;
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Browser blocked playback; controls remain visible for manual play.
      });
    }

    setUnmuted(true);
    trackBudowlane("zlecenia_video_unmute", { strona });
  }

  function handleTimeUpdate() {
    const video = videoRef.current;
    if (!video || !unmuted || !video.duration || Number.isNaN(video.duration)) {
      return;
    }
    const pct = (video.currentTime / video.duration) * 100;
    if (!trackedRef.current.p25 && pct >= 25) {
      trackedRef.current.p25 = true;
      trackBudowlane("zlecenia_video_25", { strona });
    }
    if (!trackedRef.current.p50 && pct >= 50) {
      trackedRef.current.p50 = true;
      trackBudowlane("zlecenia_video_50", { strona });
    }
    if (!trackedRef.current.p75 && pct >= 75) {
      trackedRef.current.p75 = true;
      trackBudowlane("zlecenia_video_75", { strona });
    }
  }

  function handleEnded() {
    if (!unmuted || trackedRef.current.end) return;
    trackedRef.current.end = true;
    trackBudowlane("zlecenia_video_end", { strona });
  }

  const buttonLabel = hasVideo
    ? variant === "main"
      ? ZLECENIA_COPY.main.unmuteLabel
      : ZLECENIA_COPY.film.unmuteLabel
    : ZLECENIA_COPY.videoSoonLabel;

  return (
    <div className="zlecenia-video-frame">
      {hasVideo ? (
        <video
          ref={videoRef}
          src={activeVideoSrc}
          poster={VIDEO_POSTER}
          className="zlecenia-video-el"
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
        />
      ) : (
        <Image
          src={VIDEO_POSTER}
          alt="Szymon Jurkun - Zlecenia z Google"
          fill
          sizes="(max-width: 900px) 100vw, 900px"
          priority
          className="zlecenia-video-poster"
        />
      )}

      {variant === "film" && !unmuted ? (
        <div className="zlecenia-video-badge">
          <div
            style={{
              fontWeight: 800,
              fontSize: "clamp(14px, 2vw, 22px)",
              lineHeight: 1.15,
              color: "#0F0F0F",
            }}
          >
            {ZLECENIA_COPY.film.badgeName}
          </div>
          <div
            style={{
              fontSize: "clamp(11px, 1.3vw, 14px)",
              lineHeight: 1.3,
              color: "#52525B",
              marginTop: "2px",
            }}
          >
            {ZLECENIA_COPY.film.badgeRole}
          </div>
        </div>
      ) : null}

      {!unmuted ? (
        variant === "main" ? (
          <button
            type="button"
            className="zlecenia-video-btn-main"
            disabled={!hasVideo}
            onClick={handleUnmute}
          >
            <span className="zlecenia-video-btn-main__icon" aria-hidden="true">
              <SpeakerIcon size={14} />
            </span>
            <span>{buttonLabel}</span>
          </button>
        ) : (
          <button
            type="button"
            className="zlecenia-video-btn-film"
            disabled={!hasVideo}
            onClick={handleUnmute}
          >
            <SpeakerIcon size={16} />
            <span>{buttonLabel}</span>
          </button>
        )
      ) : null}
    </div>
  );
}
