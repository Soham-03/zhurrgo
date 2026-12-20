import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="18" className="fill-forest-700" />
      <path
        d="M18 20h24c3 0 4 3 2 5L22 41c-2 2-1 4 2 4h22"
        fill="none"
        className="stroke-beige-100"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="20" r="2.6" className="fill-brass" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="Zhurrgo home">
      <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:-rotate-6" />
      <span
        className={`font-display text-2xl font-semibold tracking-tight ${
          light ? "text-beige-100" : "text-forest-800"
        }`}
      >
        zhurrgo
      </span>
    </Link>
  );
}
