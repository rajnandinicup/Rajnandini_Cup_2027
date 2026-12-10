import { site } from "@/content/site";

export function playlistId(url: string): string | null {
  if (!url) return null;
  const m = url.match(/[?&]list=([A-Za-z0-9_-]+)/);
  return m ? m[1] : null;
}

export function liveUrl(): string {
  return site.live.youtubePlaylistUrl || site.live.youtubeChannelUrl || site.social.youtube || "";
}

export function whatsappLink(message: string): string {
  const n = site.contact.whatsapp.replace(/\D/g, "");
  if (!n) return "";
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}

export function mapEmbedUrl(): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(site.venue.mapQuery)}&output=embed`;
}

export function mapLink(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.venue.mapQuery)}`;
}
