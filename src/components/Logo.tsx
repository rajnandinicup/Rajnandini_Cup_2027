import { site } from "@/content/site";

/** Fallback emblem used until /public/images/logo.(png|svg|webp) is added. */
export function Emblem({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="em-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd667" />
          <stop offset="1" stopColor="#e58f00" />
        </linearGradient>
        <linearGradient id="em-r" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ec1c45" />
          <stop offset="1" stopColor="#7d0a26" />
        </linearGradient>
      </defs>
      <path d="M32 3 56 12v18c0 15-10.5 25.5-24 31C18.5 55.5 8 45 8 30V12Z" fill="url(#em-g)" />
      <path d="M32 9 51 16.2V30c0 12-8.2 20.6-19 25.3C21.2 50.6 13 42 13 30V16.2Z" fill="url(#em-r)" />
      <text x="32" y="38" textAnchor="middle" fontFamily="Baloo Da 2, sans-serif" fontWeight="800" fontSize="19" fill="#fff">
        {site.shortName}
      </text>
    </svg>
  );
}

export default function Logo({ src, size = 48 }: { src: string | null; size?: number }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="brand-logo" src={src} alt={`${site.name} logo`} width={size} height={size} />;
  }
  return <Emblem size={size} />;
}
