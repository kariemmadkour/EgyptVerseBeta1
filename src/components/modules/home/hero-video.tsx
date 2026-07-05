"use client";

import { useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Volume2, VolumeX } from "lucide-react";
import { localeDirections, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * The hero's full-bleed video background — replaces the earlier floating
 * 3D mask card. Autoplays muted (required for autoplay in every browser)
 * with an explicit unmute control, since the source file carries a real
 * audio track. Renders its own readability overlay since it fills the
 * entire hero section behind the text content.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const t = useTranslations("Home");
  const locale = useLocale() as Locale;
  const isRtl = localeDirections[locale] === "rtl";

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    // Some browsers pause on an unmute that isn't tied tightly enough to the
    // originating click — resume defensively rather than leave it stalled.
    if (video.paused) video.play().catch(() => {});
  };

  return (
    <>
      <video
        ref={videoRef}
        src="/videos/hero-tutankhamun.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className={cn(
          "absolute inset-0 from-lapis-deep via-lapis-deep/70 to-lapis-deep/30",
          isRtl ? "bg-gradient-to-l" : "bg-gradient-to-r",
        )}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-basalt/60 via-transparent to-basalt" />

      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? t("heroVideoUnmute") : t("heroVideoMute")}
        className="absolute end-6 bottom-6 z-10 flex size-11 items-center justify-center rounded-full bg-basalt/70 text-gold-soft backdrop-blur-sm transition-colors hover:bg-basalt/90"
      >
        {muted ? <VolumeX className="size-4.5" aria-hidden /> : <Volume2 className="size-4.5" aria-hidden />}
      </button>
    </>
  );
}
