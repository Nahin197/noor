"use client";

import * as React from "react";
import { Check, Copy, Download, MessageCircle, Share2 } from "lucide-react";
import { formatDuaForCopy } from "@/lib/utils/dua-helpers";
import { localizeCategoryName, localizeDuaTitle } from "@/constants/i18n";
import { useLanguage } from "@/components/providers/language-provider";
import type { Dua } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils/cn";

type CardTheme = "emerald" | "parchment" | "midnight";

const CARD_THEMES: Record<
  CardTheme,
  {
    labelEn: string;
    labelBn: string;
    bg: string;
    border: string;
    title: string;
    arabic: string;
    body: string;
    muted: string;
    accent: string;
    pillBg: string;
    pillText: string;
  }
> = {
  emerald: {
    labelEn: "Emerald",
    labelBn: "পান্না সবুজ",
    bg: "#123D32",
    border: "#C6A76A",
    title: "#FAF8F2",
    arabic: "#FFFFFF",
    body: "#E7F0EC",
    muted: "#B4CBC2",
    accent: "#E2C488",
    pillBg: "rgba(198, 167, 106, 0.18)",
    pillText: "#F2DCA7",
  },
  parchment: {
    labelEn: "Parchment",
    labelBn: "পার্চমেন্ট",
    bg: "#FAF8F2",
    border: "#C6A76A",
    title: "#123D32",
    arabic: "#0F2922",
    body: "#2B4039",
    muted: "#5B7068",
    accent: "#9E7B3B",
    pillBg: "rgba(18, 61, 50, 0.1)",
    pillText: "#123D32",
  },
  midnight: {
    labelEn: "Midnight",
    labelBn: "নিশীথ",
    bg: "#0F1D19",
    border: "#C6A76A",
    title: "#FAF8F2",
    arabic: "#F4EFE4",
    body: "#D2DED9",
    muted: "#93ABA2",
    accent: "#D9BA7C",
    pillBg: "rgba(198, 167, 106, 0.16)",
    pillText: "#EAD097",
  },
};

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split("\n");
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) continue;

    let current = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }

  return lines;
}

function renderDuaToCanvas(
  dua: Dua,
  themeKey: CardTheme,
  opts: {
    includePronunciation: boolean;
    includeMeaning: boolean;
    includeEnglish: boolean;
    includeSource: boolean;
  },
  lang: "bn" | "en"
): HTMLCanvasElement {
  const theme = CARD_THEMES[themeKey];
  const width = 1080;
  const paddingX = 88;
  const maxTextWidth = width - paddingX * 2;

  const measureCanvas = document.createElement("canvas");
  const mctx = measureCanvas.getContext("2d")!;

  mctx.font = "700 40px Georgia, serif";
  const displayTitle = localizeDuaTitle(dua.title, lang);
  const titleLines = wrapCanvasText(mctx, displayTitle, maxTextWidth);

  mctx.font = '600 46px "Amiri", "Noto Naskh Arabic", serif';
  const arabicLines = wrapCanvasText(mctx, dua.arabic_text, maxTextWidth);

  mctx.font = '500 28px "Noto Sans Bengali", sans-serif';
  const pronLines = opts.includePronunciation
    ? wrapCanvasText(mctx, dua.bangla_pronunciation, maxTextWidth)
    : [];

  mctx.font = '400 28px "Noto Sans Bengali", sans-serif';
  const meaningLines = opts.includeMeaning
    ? wrapCanvasText(mctx, dua.bangla_meaning, maxTextWidth)
    : [];

  mctx.font = "italic 25px Inter, system-ui, sans-serif";
  const englishLines =
    opts.includeEnglish && dua.english_translation
      ? wrapCanvasText(mctx, `"${dua.english_translation}"`, maxTextWidth)
      : [];

  const totalHeight =
    210 +
    titleLines.length * 52 +
    arabicLines.length * 76 +
    48 +
    (pronLines.length > 0 ? 46 + pronLines.length * 42 : 0) +
    (meaningLines.length > 0 ? 46 + meaningLines.length * 42 : 0) +
    (englishLines.length > 0 ? 42 + englishLines.length * 36 : 0) +
    150;

  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = totalHeight * scale;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);

  // Background
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, width, totalHeight);

  // Outer decorative border
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, width - 56, totalHeight - 56);
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 40, width - 80, totalHeight - 80);
  ctx.globalAlpha = 1;

  // Header brand badge
  let y = 96;
  ctx.fillStyle = theme.accent;
  ctx.font = "600 20px Inter, system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("NOOR • PERSONAL DUA LIBRARY", paddingX, y);

  if (dua.category?.name) {
    const catLabel = localizeCategoryName(dua.category.name, lang);
    ctx.font = '600 20px "Noto Sans Bengali", Inter, sans-serif';
    ctx.textAlign = "right";
    ctx.fillStyle = theme.muted;
    ctx.fillText(catLabel, width - paddingX, y);
  }

  y += 58;
  ctx.textAlign = "left";
  ctx.fillStyle = theme.title;
  ctx.font = '700 38px "Playfair Display", Georgia, serif';
  for (const line of titleLines) {
    ctx.fillText(line, paddingX, y);
    y += 50;
  }

  // Subtle divider
  y += 10;
  ctx.fillStyle = theme.border;
  ctx.globalAlpha = 0.5;
  ctx.fillRect(paddingX, y, 120, 2);
  ctx.globalAlpha = 1;
  y += 58;

  // Arabic block (RTL)
  ctx.save();
  ctx.direction = "rtl";
  ctx.textAlign = "right";
  ctx.fillStyle = theme.arabic;
  ctx.font = '600 46px "Amiri", "Noto Naskh Arabic", serif';
  for (const line of arabicLines) {
    ctx.fillText(line, width - paddingX, y);
    y += 76;
  }
  ctx.restore();

  y += 18;
  ctx.textAlign = "left";

  if (pronLines.length > 0) {
    ctx.fillStyle = theme.accent;
    ctx.font = '600 20px "Noto Sans Bengali", Inter, sans-serif';
    ctx.fillText("উচ্চারণ", paddingX, y);
    y += 36;
    ctx.fillStyle = theme.body;
    ctx.font = '500 27px "Noto Sans Bengali", sans-serif';
    for (const line of pronLines) {
      ctx.fillText(line, paddingX, y);
      y += 42;
    }
    y += 16;
  }

  if (meaningLines.length > 0) {
    ctx.fillStyle = theme.accent;
    ctx.font = '600 20px "Noto Sans Bengali", Inter, sans-serif';
    ctx.fillText("অর্থ", paddingX, y);
    y += 36;
    ctx.fillStyle = theme.body;
    ctx.font = '400 27px "Noto Sans Bengali", sans-serif';
    for (const line of meaningLines) {
      ctx.fillText(line, paddingX, y);
      y += 42;
    }
    y += 16;
  }

  if (englishLines.length > 0) {
    ctx.fillStyle = theme.muted;
    ctx.font = "italic 25px Inter, system-ui, sans-serif";
    for (const line of englishLines) {
      ctx.fillText(line, paddingX, y);
      y += 36;
    }
  }

  // Footer source & watermark
  const footerY = totalHeight - 72;
  ctx.fillStyle = theme.muted;
  ctx.font = "500 20px Inter, system-ui, sans-serif";
  if (opts.includeSource && dua.source_reference) {
    ctx.fillText(
      `${dua.source_type}: ${dua.source_reference}`,
      paddingX,
      footerY
    );
  }
  ctx.textAlign = "right";
  ctx.fillStyle = theme.accent;
  ctx.fillText("noor197.vercel.app", width - paddingX, footerY);

  return canvas;
}

export function ShareDuaModal({
  open,
  onClose,
  dua,
}: {
  open: boolean;
  onClose: () => void;
  dua: Dua;
}) {
  const { lang, t } = useLanguage();
  const { toast } = useToast();

  const [cardTheme, setCardTheme] = React.useState<CardTheme>("emerald");
  const [includePronunciation, setIncludePronunciation] = React.useState(true);
  const [includeMeaning, setIncludeMeaning] = React.useState(true);
  const [includeEnglish, setIncludeEnglish] = React.useState(
    Boolean(dua.english_translation)
  );
  const [includeSource, setIncludeSource] = React.useState(true);
  const [busy, setBusy] = React.useState(false);
  const [copiedImg, setCopiedImg] = React.useState(false);

  const activeTheme = CARD_THEMES[cardTheme];

  const generateBlob = async (): Promise<Blob | null> => {
    if (typeof document !== "undefined" && "fonts" in document) {
      await document.fonts.ready;
    }
    const canvas = renderDuaToCanvas(
      dua,
      cardTheme,
      {
        includePronunciation,
        includeMeaning,
        includeEnglish,
        includeSource,
      },
      lang
    );
    return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  };

  const handleDownloadPng = async () => {
    setBusy(true);
    try {
      const blob = await generateBlob();
      if (!blob) throw new Error("Canvas export failed");
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const slug = dua.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      a.href = url;
      a.download = `${slug || "noor-dua"}.png`;
      a.click();
      URL.revokeObjectURL(url);
      toast({
        title: t.share.downloadedTitle,
        variant: "success",
      });
    } catch {
      toast({
        title: t.share.exportFailed,
        variant: "error",
      });
    } finally {
      setBusy(false);
    }
  };

  const handleCopyImage = async () => {
    if (
      typeof navigator === "undefined" ||
      !navigator.clipboard ||
      typeof ClipboardItem === "undefined"
    ) {
      toast({
        title: t.share.copyImgUnsupported,
        variant: "info",
      });
      return;
    }
    setBusy(true);
    try {
      const blob = await generateBlob();
      if (!blob) throw new Error("Blob failed");
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      setCopiedImg(true);
      toast({ title: t.share.copiedImgTitle, variant: "success" });
      setTimeout(() => setCopiedImg(false), 1800);
    } catch {
      toast({ title: t.share.copyImgUnsupported, variant: "info" });
    } finally {
      setBusy(false);
    }
  };

  const handleWhatsAppShare = () => {
    const snippet = formatDuaForCopy(dua, "complete", lang);
    const waUrl = `https://wa.me/?text=${encodeURIComponent(snippet)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleNativeShare = async () => {
    if (typeof navigator === "undefined" || !navigator.share) {
      handleWhatsAppShare();
      return;
    }
    setBusy(true);
    try {
      const blob = await generateBlob();
      const text = formatDuaForCopy(dua, "complete", lang);
      const displayTitle = localizeDuaTitle(dua.title, lang);
      if (blob && typeof File !== "undefined") {
        const file = new File([blob], "noor-dua.png", { type: "image/png" });
        if (navigator.canShare?.({ files: [file] })) {
          await navigator.share({
            title: displayTitle,
            text,
            files: [file],
          });
          return;
        }
      }
      await navigator.share({ title: displayTitle, text });
    } catch {
      // User canceled share dialog
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t.share.modalTitle}
      description={t.share.modalDesc}
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-5">
        {/* Theme Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(CARD_THEMES) as CardTheme[]).map((key) => {
              const info = CARD_THEMES[key];
              const active = cardTheme === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCardTheme(key)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: info.bg }}
                  />
                  {lang === "bn" ? info.labelBn : info.labelEn}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => setIncludePronunciation((v) => !v)}
              className={cn(
                "rounded-lg border px-2.5 py-1 transition-colors",
                includePronunciation
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground"
              )}
            >
              {t.reader.banglaPronLabel}
            </button>
            <button
              type="button"
              onClick={() => setIncludeMeaning((v) => !v)}
              className={cn(
                "rounded-lg border px-2.5 py-1 transition-colors",
                includeMeaning
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground"
              )}
            >
              {t.reader.banglaMeaningLabel}
            </button>
            {dua.english_translation && (
              <button
                type="button"
                onClick={() => setIncludeEnglish((v) => !v)}
                className={cn(
                  "rounded-lg border px-2.5 py-1 transition-colors",
                  includeEnglish
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-border text-muted-foreground"
                )}
              >
                {t.reader.englishLabel}
              </button>
            )}
            <button
              type="button"
              onClick={() => setIncludeSource((v) => !v)}
              className={cn(
                "rounded-lg border px-2.5 py-1 transition-colors",
                includeSource
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground"
              )}
            >
              {t.reader.sourceHeader}
            </button>
          </div>
        </div>

        {/* Live Card Preview */}
        <div
          className="rounded-2xl border-2 p-6 shadow-md transition-colors"
          style={{
            backgroundColor: activeTheme.bg,
            borderColor: activeTheme.border,
          }}
        >
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-wider uppercase">
            <span style={{ color: activeTheme.accent }}>
              Noor • Personal Dua Library
            </span>
            {dua.category?.name && (
              <span style={{ color: activeTheme.muted }}>
                {localizeCategoryName(dua.category.name, lang)}
              </span>
            )}
          </div>

          <h3
            className="font-heading mt-3 text-xl font-bold"
            style={{ color: activeTheme.title }}
          >
            {localizeDuaTitle(dua.title, lang)}
          </h3>

          <div
            className="mt-2 h-0.5 w-16 opacity-60"
            style={{ backgroundColor: activeTheme.border }}
          />

          <p
            dir="rtl"
            className="font-arabic mt-4 text-right text-2xl leading-[2.1]"
            style={{ color: activeTheme.arabic }}
          >
            {dua.arabic_text}
          </p>

          {includePronunciation && (
            <p
              className="font-bengali mt-4 text-sm leading-relaxed"
              style={{ color: activeTheme.body }}
            >
              <strong style={{ color: activeTheme.accent }}>উচ্চারণ: </strong>
              {dua.bangla_pronunciation}
            </p>
          )}

          {includeMeaning && (
            <p
              className="font-bengali mt-2.5 text-sm leading-relaxed"
              style={{ color: activeTheme.body }}
            >
              <strong style={{ color: activeTheme.accent }}>অর্থ: </strong>
              {dua.bangla_meaning}
            </p>
          )}

          {includeEnglish && dua.english_translation && (
            <p
              className="mt-2.5 text-xs italic leading-relaxed"
              style={{ color: activeTheme.muted }}
            >
              &ldquo;{dua.english_translation}&rdquo;
            </p>
          )}

          <div
            className="mt-5 flex items-center justify-between text-[11px]"
            style={{ color: activeTheme.muted }}
          >
            <span>
              {includeSource && dua.source_reference
                ? `${dua.source_type}: ${dua.source_reference}`
                : ""}
            </span>
            <span style={{ color: activeTheme.accent }}>noor197.vercel.app</span>
          </div>
        </div>

        {/* Share Action Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={handleWhatsAppShare}
          >
            <MessageCircle className="h-4 w-4 text-emerald-600" />
            WhatsApp
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => void handleCopyImage()}
            disabled={busy}
          >
            {copiedImg ? (
              <Check className="h-4 w-4 text-primary" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {t.share.copyImage}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => void handleNativeShare()}
            disabled={busy}
          >
            <Share2 className="h-4 w-4" />
            {t.share.shareBtn}
          </Button>
          <Button
            type="button"
            onClick={() => void handleDownloadPng()}
            disabled={busy}
          >
            <Download className="h-4 w-4" />
            {t.share.downloadPng}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
