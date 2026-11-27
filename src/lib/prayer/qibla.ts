export const KAABA_COORDS = {
  latitude: 21.422487,
  longitude: 39.826206,
} as const;

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDegrees(rad: number): number {
  return (rad * 180) / Math.PI;
}

/**
 * Calculates the great-circle initial bearing (in degrees clockwise from True North, [0, 360))
 * from a given latitude/longitude to the Kaaba in Makkah.
 */
export function calculateQiblaBearing(
  latitude: number,
  longitude: number
): number {
  const lat1 = toRadians(latitude);
  const lon1 = toRadians(longitude);
  const lat2 = toRadians(KAABA_COORDS.latitude);
  const lon2 = toRadians(KAABA_COORDS.longitude);

  const dLon = lon2 - lon1;
  const y = Math.sin(dLon) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);

  const bearingRad = Math.atan2(y, x);
  const bearingDeg = (toDegrees(bearingRad) + 360) % 360;
  return Number(bearingDeg.toFixed(1));
}

/**
 * Computes Haversine surface distance in kilometers from the given coordinates to the Kaaba.
 */
export function calculateDistanceToKaabaKm(
  latitude: number,
  longitude: number
): number {
  const earthRadiusKm = 6371;
  const dLat = toRadians(KAABA_COORDS.latitude - latitude);
  const dLon = toRadians(KAABA_COORDS.longitude - longitude);
  const lat1 = toRadians(latitude);
  const lat2 = toRadians(KAABA_COORDS.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(earthRadiusKm * c);
}

/**
 * Returns shortest signed angular difference in [-180, 180].
 */
export function shortestAngleDelta(targetDeg: number, currentDeg: number): number {
  return ((targetDeg - currentDeg + 540) % 360) - 180;
}

const CARDINALS_EN = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const;
const CARDINALS_BN = [
  "উত্তর",
  "উত্তর-পূর্ব",
  "পূর্ব",
  "দক্ষিণ-পূর্ব",
  "দক্ষিণ",
  "দক্ষিণ-পশ্চিম",
  "পশ্চিম",
  "উত্তর-পশ্চিম",
] as const;

export function getCardinalDirection(
  bearingDeg: number,
  lang: "en" | "bn" = "en"
): string {
  const index = Math.round((((bearingDeg % 360) + 360) % 360) / 45) % 8;
  return lang === "bn" ? CARDINALS_BN[index] : CARDINALS_EN[index];
}
