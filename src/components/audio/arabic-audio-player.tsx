"use client";

import * as React from "react";
import {
  Check,
  Download,
  Headphones,
  Link2,
  Loader2,
  Pause,
  Play,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  AUDIO_CACHE_NAME,
  buildTtsAudioUrl,
  CURATED_RECITERS,
  isValidCustomAudioUrl,
  resolveRecitationSource,
  type ReciterId,
} from "@/lib/audio/recitations";
import { useLanguage } from "@/components/providers/language-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/form-controls";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils/cn";

const RECITER_STORAGE_KEY = "noor:audio:reciter";

interface ArabicAudioPlayerProps {
  arabicText: string;
  sourceReference?: string | null;
  itemKey?: string | null;
  duaId?: string;
  variant?: "bar" | "compact";
  allowCustomLink?: boolean;
  className?: string;
}

export function ArabicAudioPlayer({
  arabicText,
  sourceReference,
  itemKey,
  duaId,
  variant = "bar",
  allowCustomLink = false,
  className,
}: ArabicAudioPlayerProps) {
  const { lang, t } = useLanguage();
  const { toast } = useToast();
  const playerId = React.useId();

  const [reciterId, setReciterId] = React.useState<ReciterId>("ar.alafasy");
  const [customUrl, setCustomUrl] = React.useState<string>("");
  const [customDraft, setCustomDraft] = React.useState<string>("");
  const [showCustomInput, setShowCustomInput] = React.useState(false);

  const [status, setStatus] = React.useState<
    "idle" | "loading" | "playing" | "paused"
  >("idle");
  const [trackIndex, setTrackIndex] = React.useState(0);
  const [cachedOffline, setCachedOffline] = React.useState(false);
  const [cachingAudio, setCachingAudio] = React.useState(false);

  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const ttsTimerRef = React.useRef<number | null>(null);
  const tracksRef = React.useRef<{ url: string; label: string }[]>([]);
  const currentIndexRef = React.useRef(0);
  const playTrackAtRef = React.useRef<(index: number) => Promise<void>>(
    async () => {}
  );

  React.useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        const storedReciter = window.localStorage.getItem(
          RECITER_STORAGE_KEY
        ) as ReciterId | null;
        if (
          storedReciter &&
          CURATED_RECITERS.some((r) => r.id === storedReciter)
        ) {
          setReciterId(storedReciter);
        }
        if (duaId) {
          const savedLink =
            window.localStorage.getItem(`noor:dua-audio:${duaId}`) ?? "";
          setCustomUrl(savedLink);
          setCustomDraft(savedLink);
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [duaId]);

  const resolved = React.useMemo(
    () =>
      resolveRecitationSource({
        sourceReference,
        itemKey,
        customAudioUrl: customUrl,
        reciterId,
      }),
    [sourceReference, itemKey, customUrl, reciterId]
  );

  const playbackTracks = React.useMemo(
    () =>
      resolved.tracks.length > 0
        ? resolved.tracks
        : [{ url: buildTtsAudioUrl(arabicText), label: "Arabic Audio" }],
    [resolved.tracks, arabicText]
  );

  React.useEffect(() => {
    tracksRef.current = playbackTracks;
  }, [playbackTracks]);

  React.useEffect(() => {
    let cancelled = false;
    void (async () => {
      if (
        resolved.tracks.length === 0 ||
        typeof window === "undefined" ||
        !("caches" in window)
      ) {
        if (!cancelled) setCachedOffline(false);
        return;
      }
      try {
        const cache = await window.caches.open(AUDIO_CACHE_NAME);
        const matches = await Promise.all(
          resolved.tracks.map((tr) => cache.match(tr.url))
        );
        if (!cancelled) {
          setCachedOffline(matches.every(Boolean));
        }
      } catch {
        if (!cancelled) setCachedOffline(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [resolved.tracks]);

  const stopAll = React.useCallback(() => {
    if (ttsTimerRef.current !== null) {
      window.clearTimeout(ttsTimerRef.current);
      ttsTimerRef.current = null;
    }
    if (audioRef.current) {
      const active = audioRef.current;
      audioRef.current = null;
      active.oncanplay = null;
      active.onended = null;
      active.onerror = null;
      active.pause();
      active.removeAttribute("src");
    }
    if (
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      (window.speechSynthesis.speaking || window.speechSynthesis.pending)
    ) {
      window.speechSynthesis.cancel();
    }
    currentIndexRef.current = 0;
    setTrackIndex(0);
    setStatus("idle");
  }, []);

  React.useEffect(() => {
    const handleOtherPlayer = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail !== playerId) {
        stopAll();
      }
    };
    window.addEventListener("noor:audio-play", handleOtherPlayer);
    return () => {
      window.removeEventListener("noor:audio-play", handleOtherPlayer);
      stopAll();
    };
  }, [playerId, stopAll]);

  const speakWithTtsFallback = React.useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setStatus("idle");
      toast({
        title: t.audio.unavailable,
        variant: "info",
      });
      return;
    }

    const startSpeech = () => {
      const voices = window.speechSynthesis.getVoices();
      const arabicVoice = voices.find((v) =>
        v.lang.toLowerCase().startsWith("ar")
      );
      if (!arabicVoice && voices.length > 0) {
        setStatus("idle");
        toast({
          title: t.audio.unavailable,
          variant: "info",
        });
        return;
      }

      const utterance = new SpeechSynthesisUtterance(arabicText);
      utterance.lang = arabicVoice?.lang ?? "ar-SA";
      if (arabicVoice) utterance.voice = arabicVoice;
      utterance.rate = 0.85;
      utterance.onend = () => setStatus("idle");
      utterance.onerror = () => {
        setStatus("idle");
        toast({
          title: t.audio.unavailable,
          variant: "info",
        });
      };

      setStatus("playing");
      window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
      ttsTimerRef.current = window.setTimeout(() => {
        ttsTimerRef.current = null;
        startSpeech();
      }, 60);
    } else {
      startSpeech();
    }
  }, [arabicText, t.audio.unavailable, toast]);

  const playTrackAt = React.useCallback(
    async (index: number) => {
      const tracks = tracksRef.current;
      if (!tracks[index]) {
        stopAll();
        return;
      }

      if (audioRef.current) {
        const prev = audioRef.current;
        audioRef.current = null;
        prev.oncanplay = null;
        prev.onended = null;
        prev.onerror = null;
        prev.pause();
        prev.removeAttribute("src");
      }

      window.dispatchEvent(
        new CustomEvent("noor:audio-play", { detail: playerId })
      );

      currentIndexRef.current = index;
      setTrackIndex(index);
      setStatus("loading");

      const audio = new Audio(tracks[index].url);
      audioRef.current = audio;
      let fallbackTriggered = false;

      const triggerFallback = () => {
        if (fallbackTriggered || audioRef.current !== audio) return;
        fallbackTriggered = true;
        audioRef.current = null;
        audio.oncanplay = null;
        audio.onended = null;
        audio.onerror = null;
        speakWithTtsFallback();
      };

      audio.oncanplay = () => {
        if (audioRef.current === audio) {
          setStatus("playing");
        }
      };

      audio.onended = () => {
        if (audioRef.current !== audio) return;
        const nextIdx = currentIndexRef.current + 1;
        if (nextIdx < tracksRef.current.length) {
          void playTrackAtRef.current(nextIdx);
        } else {
          stopAll();
        }
      };

      audio.onerror = triggerFallback;

      try {
        await audio.play();
        if (audioRef.current === audio) {
          setStatus("playing");
        }
      } catch {
        triggerFallback();
      }
    },
    [playerId, speakWithTtsFallback, stopAll]
  );

  React.useEffect(() => {
    playTrackAtRef.current = playTrackAt;
  }, [playTrackAt]);

  const handlePlayPause = () => {
    if (status === "playing") {
      if (audioRef.current) {
        audioRef.current.pause();
        setStatus("paused");
      } else {
        stopAll();
      }
      return;
    }

    if (status === "paused" && audioRef.current) {
      window.dispatchEvent(
        new CustomEvent("noor:audio-play", { detail: playerId })
      );
      setStatus("playing");
      void audioRef.current.play().catch(() => stopAll());
      return;
    }

    if (playbackTracks.length > 0) {
      void playTrackAt(0);
    } else {
      speakWithTtsFallback();
    }
  };

  const handleReciterChange = (nextReciter: ReciterId) => {
    stopAll();
    setReciterId(nextReciter);
    try {
      window.localStorage.setItem(RECITER_STORAGE_KEY, nextReciter);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSaveAudioOffline = async () => {
    if (resolved.tracks.length === 0 || !("caches" in window)) return;
    setCachingAudio(true);
    try {
      const cache = await window.caches.open(AUDIO_CACHE_NAME);
      await Promise.all(
        resolved.tracks.map(async (tr) => {
          const res = await fetch(tr.url);
          if (res.ok) {
            await cache.put(tr.url, res);
          }
        })
      );
      setCachedOffline(true);
      toast({
        title: t.audio.savedOffline,
        variant: "success",
      });
    } catch {
      toast({
        title: t.audio.unavailable,
        variant: "error",
      });
    } finally {
      setCachingAudio(false);
    }
  };

  const handleSaveCustomLink = () => {
    const trimmed = customDraft.trim();
    if (trimmed && !isValidCustomAudioUrl(trimmed)) {
      toast({
        title: "Invalid audio URL",
        description: "Use an http(s):// MP3/audio URL.",
        variant: "error",
      });
      return;
    }
    stopAll();
    setCustomUrl(trimmed);
    setShowCustomInput(false);
    if (duaId) {
      try {
        if (trimmed) {
          window.localStorage.setItem(`noor:dua-audio:${duaId}`, trimmed);
        } else {
          window.localStorage.removeItem(`noor:dua-audio:${duaId}`);
        }
      } catch {
        // Ignore
      }
    }
  };

  if (variant === "compact") {
    const isActive = status === "playing" || status === "loading";
    return (
      <Button
        type="button"
        variant={isActive ? "default" : "outline"}
        size="sm"
        onClick={() => (isActive ? stopAll() : handlePlayPause())}
        aria-label={isActive ? t.audio.stop : t.audio.listen}
        className={className}
      >
        {status === "loading" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : isActive ? (
          <VolumeX className="h-3.5 w-3.5" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" />
        )}
        {isActive ? t.audio.stop : t.audio.listen}
      </Button>
    );
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card-soft p-3.5 sm:p-4 space-y-3",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant={status === "playing" ? "default" : "secondary"}
            onClick={handlePlayPause}
          >
            {status === "loading" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : status === "playing" ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
            {status === "loading"
              ? t.audio.loading
              : status === "playing"
                ? t.audio.pause
                : status === "paused"
                  ? t.audio.resume
                  : t.audio.listen}
          </Button>

          {status !== "idle" && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={stopAll}
            >
              <Square className="h-3.5 w-3.5" />
              {t.audio.stop}
            </Button>
          )}

          <Badge variant={resolved.kind === "tts" ? "outline" : "gold"}>
            <Headphones className="mr-1 h-3 w-3" />
            {resolved.kind === "quran"
              ? t.audio.humanBadge
              : resolved.kind === "custom"
                ? t.audio.customBadge
                : t.audio.ttsBadge}
          </Badge>

          {resolved.tracks.length > 1 && status !== "idle" && (
            <span className="text-xs font-medium text-muted-foreground">
              {trackIndex + 1} / {resolved.tracks.length}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {resolved.kind === "quran" && (
            <>
              <Select
                aria-label={t.audio.reciterLabel}
                value={reciterId}
                onChange={(e) =>
                  handleReciterChange(e.target.value as ReciterId)
                }
                className="h-8 w-auto min-w-44 text-xs"
              >
                {CURATED_RECITERS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {lang === "bn" ? r.nameBn : r.nameEn}
                  </option>
                ))}
              </Select>

              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => void handleSaveAudioOffline()}
                disabled={cachingAudio || cachedOffline}
              >
                {cachedOffline ? (
                  <Check className="h-3.5 w-3.5 text-primary" />
                ) : (
                  <Download className="h-3.5 w-3.5" />
                )}
                {cachingAudio
                  ? t.audio.savingOffline
                  : cachedOffline
                    ? t.audio.savedOffline
                    : t.audio.saveOffline}
              </Button>
            </>
          )}

          {allowCustomLink && (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setShowCustomInput((v) => !v)}
            >
              <Link2 className="h-3.5 w-3.5" />
              {t.audio.setCustomUrl}
            </Button>
          )}
        </div>
      </div>

      {showCustomInput && allowCustomLink && (
        <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
          <Input
            type="url"
            placeholder={t.audio.customUrlPlaceholder}
            value={customDraft}
            onChange={(e) => setCustomDraft(e.target.value)}
            className="h-9 flex-1 min-w-52 text-xs"
          />
          <Button type="button" size="sm" onClick={handleSaveCustomLink}>
            {t.audio.saveCustomUrl}
          </Button>
          {customUrl && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setCustomDraft("");
                setCustomUrl("");
                setShowCustomInput(false);
                if (duaId) {
                  window.localStorage.removeItem(`noor:dua-audio:${duaId}`);
                }
              }}
            >
              {t.audio.clearCustomUrl}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
