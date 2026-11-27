"use client";

import * as React from "react";
import { Compass, LocateFixed, Navigation } from "lucide-react";
import {
  calculateDistanceToKaabaKm,
  calculateQiblaBearing,
  getCardinalDirection,
  shortestAngleDelta,
} from "@/lib/prayer/qibla";
import { useLanguage } from "@/components/providers/language-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

interface QiblaCompassProps {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
  onDetectLocation: () => void;
  detectingLocation: boolean;
}

interface OrientationEventWithWebkit extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

interface DeviceOrientationConstructorWithPermission {
  requestPermission?: () => Promise<"granted" | "denied">;
}

export function QiblaCompass({
  latitude,
  longitude,
  city,
  country,
  onDetectLocation,
  detectingLocation,
}: QiblaCompassProps) {
  const { lang, t } = useLanguage();

  const bearing = React.useMemo(
    () => calculateQiblaBearing(latitude, longitude),
    [latitude, longitude]
  );
  const distanceKm = React.useMemo(
    () => calculateDistanceToKaabaKm(latitude, longitude),
    [latitude, longitude]
  );
  const cardinal = React.useMemo(
    () => getCardinalDirection(bearing, lang),
    [bearing, lang]
  );

  const [deviceHeading, setDeviceHeading] = React.useState<number | null>(null);
  const [sensorActive, setSensorActive] = React.useState(false);
  const [sensorError, setSensorError] = React.useState<string | null>(null);

  const handleOrientation = React.useCallback((event: DeviceOrientationEvent) => {
    const ev = event as OrientationEventWithWebkit;
    let heading: number | null = null;
    if (typeof ev.webkitCompassHeading === "number" && !Number.isNaN(ev.webkitCompassHeading)) {
      heading = ev.webkitCompassHeading;
    } else if (typeof ev.alpha === "number" && !Number.isNaN(ev.alpha)) {
      heading = (360 - ev.alpha) % 360;
    }

    if (heading !== null) {
      setDeviceHeading(Math.round(heading));
      setSensorError(null);
    }
  }, []);

  const stopCompassSensor = React.useCallback(() => {
    window.removeEventListener("deviceorientationabsolute", handleOrientation as EventListener);
    window.removeEventListener("deviceorientation", handleOrientation);
    setSensorActive(false);
    setDeviceHeading(null);
  }, [handleOrientation]);

  const startCompassSensor = async () => {
    if (typeof window === "undefined" || !("DeviceOrientationEvent" in window)) {
      setSensorError(t.prayer.compassUnsupported);
      return;
    }

    try {
      const ctor = window.DeviceOrientationEvent as unknown as DeviceOrientationConstructorWithPermission;
      if (typeof ctor.requestPermission === "function") {
        const result = await ctor.requestPermission();
        if (result !== "granted") {
          setSensorError(t.prayer.compassPermissionDenied);
          return;
        }
      }

      window.addEventListener("deviceorientationabsolute", handleOrientation as EventListener);
      window.addEventListener("deviceorientation", handleOrientation);
      setSensorActive(true);
      setSensorError(null);
    } catch {
      setSensorError(t.prayer.compassUnsupported);
    }
  };

  React.useEffect(() => {
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("deviceorientationabsolute", handleOrientation as EventListener);
        window.removeEventListener("deviceorientation", handleOrientation);
      }
    };
  }, [handleOrientation]);

  const needleRotation =
    deviceHeading !== null ? (bearing - deviceHeading + 360) % 360 : bearing;
  const deltaDeg =
    deviceHeading !== null ? Math.abs(shortestAngleDelta(bearing, deviceHeading)) : null;
  const isAligned = deltaDeg !== null && deltaDeg <= 6;

  return (
    <section className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8">
      <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Compass Dial */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
            <svg
              viewBox="0 0 260 260"
              className="h-full w-full drop-shadow-xs"
              aria-label={t.prayer.qiblaTab}
            >
              {/* Outer Ring */}
              <circle
                cx="130"
                cy="130"
                r="120"
                className={cn(
                  "fill-card-soft stroke-2 transition-colors duration-300",
                  isAligned ? "stroke-primary" : "stroke-border"
                )}
              />
              <circle
                cx="130"
                cy="130"
                r="98"
                fill="none"
                className="stroke-border/70 stroke-1"
                strokeDasharray="4 4"
              />

              {/* Rotating Dial Marks (rotates inversely with deviceHeading when live compass active) */}
              <g
                transform={`rotate(${deviceHeading !== null ? -deviceHeading : 0} 130 130)`}
                className="transition-transform duration-150 ease-out"
              >
                {Array.from({ length: 36 }).map((_, idx) => {
                  const deg = idx * 10;
                  const isMajor = deg % 90 === 0;
                  const isMedium = deg % 30 === 0;
                  return (
                    <line
                      key={deg}
                      x1="130"
                      y1="14"
                      x2="130"
                      y2={isMajor ? "26" : isMedium ? "22" : "18"}
                      transform={`rotate(${deg} 130 130)`}
                      className={
                        isMajor
                          ? "stroke-primary stroke-2"
                          : "stroke-muted-foreground/45 stroke-1"
                      }
                    />
                  );
                })}

                <text
                  x="130"
                  y="40"
                  textAnchor="middle"
                  className="fill-primary text-xs font-bold"
                >
                  N
                </text>
                <text
                  x="222"
                  y="134"
                  textAnchor="middle"
                  className="fill-muted-foreground text-xs font-semibold"
                >
                  E
                </text>
                <text
                  x="130"
                  y="228"
                  textAnchor="middle"
                  className="fill-muted-foreground text-xs font-semibold"
                >
                  S
                </text>
                <text
                  x="38"
                  y="134"
                  textAnchor="middle"
                  className="fill-muted-foreground text-xs font-semibold"
                >
                  W
                </text>
              </g>

              {/* Qibla Pointer Needle */}
              <g
                transform={`rotate(${needleRotation} 130 130)`}
                className="transition-transform duration-200 ease-out"
              >
                {/* Needle Arrow */}
                <polygon
                  points="130,36 140,126 130,116 120,126"
                  className={cn(
                    "transition-colors duration-300",
                    isAligned ? "fill-primary" : "fill-accent"
                  )}
                />
                {/* Tail */}
                <polygon
                  points="130,214 136,134 130,142 124,134"
                  className="fill-muted-foreground/30"
                />
                {/* Kaaba Marker near Tip */}
                <rect
                  x="122"
                  y="46"
                  width="16"
                  height="16"
                  rx="3"
                  className="fill-[#123D32] stroke-[#C6A76A] stroke-[1.5]"
                />
                <line
                  x1="122"
                  y1="51"
                  x2="138"
                  y2="51"
                  className="stroke-[#C6A76A] stroke-[1.5]"
                />
              </g>

              {/* Center Pivot */}
              <circle
                cx="130"
                cy="130"
                r="8"
                className="fill-primary stroke-card stroke-2"
              />
            </svg>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {isAligned && (
              <Badge className="bg-primary text-primary-foreground">
                {t.prayer.qiblaAligned}
              </Badge>
            )}
            {deviceHeading !== null && (
              <Badge variant="gold">
                {t.prayer.deviceHeading}: {deviceHeading}°
              </Badge>
            )}
          </div>
        </div>

        {/* Details & Controls */}
        <div className="space-y-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Compass className="h-3.5 w-3.5" />
              {t.prayer.qiblaTab}
            </div>
            <h2 className="font-heading mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
              {bearing}° ({cardinal})
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t.prayer.qiblaFromNorth}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card-soft p-4">
              <p className="text-xs font-medium text-muted-foreground uppercase">
                {t.prayer.locationHeader}
              </p>
              <p className="mt-1 font-semibold text-foreground">
                {city}, {country}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {latitude.toFixed(4)}°, {longitude.toFixed(4)}°
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card-soft p-4">
              <p className="text-xs font-medium text-muted-foreground uppercase">
                {t.prayer.distanceToKaaba}
              </p>
              <p className="mt-1 font-semibold text-foreground">
                {distanceKm.toLocaleString()} km
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Al-Masjid al-Haram, Makkah
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border/80 bg-muted/40 p-4 text-xs leading-relaxed text-muted-foreground">
            {t.prayer.qiblaInstructions}
          </div>

          {sensorError && (
            <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive">
              {sensorError}
            </p>
          )}

          <div className="flex flex-wrap gap-2.5">
            {!sensorActive ? (
              <Button
                type="button"
                onClick={() => void startCompassSensor()}
              >
                <Navigation className="h-4 w-4" />
                {t.prayer.enableLiveCompass}
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                onClick={stopCompassSensor}
              >
                {t.prayer.stopLiveCompass}
              </Button>
            )}

            <Button
              type="button"
              variant="outline"
              onClick={onDetectLocation}
              disabled={detectingLocation}
            >
              <LocateFixed className="h-4 w-4" />
              {detectingLocation ? t.prayer.detecting : t.prayer.useMyLocation}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
