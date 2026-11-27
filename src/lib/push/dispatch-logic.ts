/**
 * Checks whether currentSecondsSinceMidnight falls inside a dispatcher tick window
 * of targetSecondsSinceMidnight (wrapping safely around midnight).
 */
export function isTargetWithinDispatchWindow(
  currentSecondsSinceMidnight: number,
  targetSecondsSinceMidnight: number,
  windowSeconds = 180
): boolean {
  const diff = Math.abs(currentSecondsSinceMidnight - targetSecondsSinceMidnight);
  const wrappedDiff = Math.min(diff, 86400 - diff);
  return wrappedDiff <= windowSeconds;
}

export function buildPushPrayerMessage(
  prayerName: string,
  prayerTime: string,
  leadMinutes: number
): { title: string; body: string } {
  if (leadMinutes > 0) {
    return {
      title: `Noor — ${prayerName} in ${leadMinutes}m`,
      body: `${prayerName} prayer time starts at ${prayerTime}.`,
    };
  }
  return {
    title: `Noor — ${prayerName} Prayer Time`,
    body: `It is now time for ${prayerName} prayer (${prayerTime}).`,
  };
}
