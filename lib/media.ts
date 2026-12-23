/** Add owner-approved videos here, newest first. Leave an empty list until ready.
 * Use the video's 11-character YouTube ID (the v= value), not a full URL.
 * Optional dates, captions, and actual lifting PR metadata are displayed as supplied.
 */
export type LiftingMetadata = {
  lift?: string;
  weight?: string;
  date?: string;
};

export type MediaVideo = {
  youtubeId: string;
  title: string;
  caption?: string;
  date?: string;
  lifting?: LiftingMetadata;
};

export const liftingVideos: MediaVideo[] = [];
export const vacationVideos: MediaVideo[] = [];

/** Only validated IDs can reach the fixed, privacy-enhanced embed origin. */
export function youtubeEmbedUrl(id: string): string | null {
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
  return `https://www.youtube-nocookie.com/embed/${id}`;
}
