/** A time of day as HH:MM:SS. */
export function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString('en-GB');
}
