"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Maximize2, X } from "lucide-react";

interface WebkitHTMLVideoElement extends HTMLVideoElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
  webkitEnterFullscreen?: () => void;
}

interface WebkitDocument extends Document {
  webkitFullscreenElement?: Element | null;
}

interface CorporateAutoplayVideoProps {
  src: string;
  ariaLabel: string;
}

export const CorporateAutoplayVideo: React.FC<CorporateAutoplayVideoProps> = ({
  src,
  ariaLabel,
}) => {
  const videoRef = useRef<WebkitHTMLVideoElement | null>(null);
  const modalVideoRef = useRef<WebkitHTMLVideoElement | null>(null);
  const isFullscreenRef = useRef(false);
  const isModalOpenRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const resumeSilentLoop = useCallback(() => {
    const video = videoRef.current;
    if (!video || isFullscreenRef.current || isModalOpenRef.current) return;

    video.defaultMuted = true;
    video.muted = true;
    video.play().catch(() => {});

    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      const current = videoRef.current;
      if (
        current &&
        !isFullscreenRef.current &&
        !isModalOpenRef.current &&
        current.paused
      ) {
        current.muted = true;
        current.play().catch(() => {});
      }
    }, 120);
  }, []);

  // Ensure silent autoplay starts immediately on page load
  useEffect(() => {
    resumeSilentLoop();

    return () => {
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, [resumeSilentLoop]);

  // Track native fullscreen & iOS Safari fullscreen transitions
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleFullscreenChange = () => {
      const doc = document as WebkitDocument;
      const activeEl = document.fullscreenElement || doc.webkitFullscreenElement;
      const nowFullscreen = activeEl === video;

      isFullscreenRef.current = nowFullscreen;
      setIsFullscreen(nowFullscreen);

      if (nowFullscreen) {
        video.muted = false;
        video.volume = 1;
        video.play().catch(() => {});
      } else if (!isModalOpenRef.current) {
        resumeSilentLoop();
      }
    };

    const handleWebkitBeginFullscreen = () => {
      isFullscreenRef.current = true;
      setIsFullscreen(true);
      video.muted = false;
      video.volume = 1;
      video.play().catch(() => {});
    };

    const handleWebkitEndFullscreen = () => {
      isFullscreenRef.current = false;
      setIsFullscreen(false);
      resumeSilentLoop();
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    video.addEventListener("webkitbeginfullscreen", handleWebkitBeginFullscreen);
    video.addEventListener("webkitendfullscreen", handleWebkitEndFullscreen);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener(
        "webkitfullscreenchange",
        handleFullscreenChange
      );
      video.removeEventListener(
        "webkitbeginfullscreen",
        handleWebkitBeginFullscreen
      );
      video.removeEventListener(
        "webkitendfullscreen",
        handleWebkitEndFullscreen
      );
    };
  }, [resumeSilentLoop]);

  // Lock body scroll & close modal on Escape when fallback modal is active
  useEffect(() => {
    isModalOpenRef.current = isModalOpen;
    if (!isModalOpen) return;

    document.body.style.overflow = "hidden";
    const modalVideo = modalVideoRef.current;
    const inlineVideo = videoRef.current;

    if (modalVideo && inlineVideo) {
      modalVideo.currentTime = inlineVideo.currentTime;
      modalVideo.muted = false;
      modalVideo.volume = 1;
      modalVideo.play().catch(() => {});
      inlineVideo.pause();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        isModalOpenRef.current = false;
        setIsModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      isModalOpenRef.current = false;
      resumeSilentLoop();
    };
  }, [isModalOpen, resumeSilentLoop]);

  const handleVolumeChange = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!isFullscreenRef.current && !isModalOpenRef.current && !video.muted) {
      video.muted = true;
    }
  };

  const handleCanPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!isFullscreenRef.current && !isModalOpenRef.current && video.paused) {
      resumeSilentLoop();
    }
  };

  const handlePause = () => {
    if (!isFullscreenRef.current && !isModalOpenRef.current) {
      resumeSilentLoop();
    }
  };

  const enterFullscreen = async () => {
    const video = videoRef.current;
    if (!video || isFullscreenRef.current) return;

    // Unmute synchronously inside the user gesture before entering fullscreen
    video.muted = false;
    video.volume = 1;

    try {
      if (video.requestFullscreen) {
        isFullscreenRef.current = true;
        await video.requestFullscreen();
        setIsFullscreen(true);
        video.play().catch(() => {});
        return;
      }
      if (video.webkitRequestFullscreen) {
        isFullscreenRef.current = true;
        await video.webkitRequestFullscreen();
        setIsFullscreen(true);
        video.play().catch(() => {});
        return;
      }
      if (video.webkitEnterFullscreen) {
        isFullscreenRef.current = true;
        video.webkitEnterFullscreen();
        setIsFullscreen(true);
        video.play().catch(() => {});
        return;
      }
    } catch {
      isFullscreenRef.current = false;
      video.muted = true;
    }

    // Fallback fullscreen overlay if native Fullscreen API is unavailable/blocked
    setIsModalOpen(true);
  };

  const closeModal = () => {
    isModalOpenRef.current = false;
    setIsModalOpen(false);
    resumeSilentLoop();
  };

  return (
    <>
      <div
        onClick={enterFullscreen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            enterFullscreen();
          }
        }}
        aria-label={`${ariaLabel} — click to watch full screen with sound`}
        className="group relative aspect-[9/16] w-full bg-[#111111] rounded-2xl border border-[rgba(15,15,15,0.08)] overflow-hidden shadow-sm cursor-pointer select-none"
      >
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={isFullscreen}
          controlsList="nodownload"
          disablePictureInPicture
          onContextMenu={(e) => e.preventDefault()}
          onCanPlay={handleCanPlay}
          onPause={handlePause}
          onVolumeChange={handleVolumeChange}
          aria-label={ariaLabel}
          className={`w-full h-full ${
            isFullscreen ? "object-contain bg-black" : "object-cover"
          }`}
        >
          Your browser does not support the video tag.
        </video>

        {!isFullscreen && (
          <div className="pointer-events-none absolute bottom-3 right-3 bg-[#020101]/80 group-hover:bg-[#020101] text-white text-[11px] font-semibold tracking-wider px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md backdrop-blur-xs transition-all">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Full screen</span>
          </div>
        )}
      </div>

      {isModalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] bg-black/95 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md animate-fade-in"
            onClick={closeModal}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close full screen video"
              className="absolute top-4 right-4 z-10 min-w-[44px] min-h-[44px] p-2.5 rounded-full bg-white/15 hover:bg-white/30 text-white transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <div
              className="relative h-[85vh] max-w-full aspect-[9/16] rounded-xl overflow-hidden bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                ref={modalVideoRef}
                src={src}
                autoPlay
                loop
                controls
                controlsList="nodownload"
                disablePictureInPicture
                onContextMenu={(e) => e.preventDefault()}
                playsInline
                aria-label={ariaLabel}
                className="w-full h-full object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
