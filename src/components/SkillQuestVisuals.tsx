import { Lock } from 'lucide-react';

export function PythonEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M23.8 6C15.5 6 16 9.6 16 9.6l.01 3.74h7.95v1.12H12.88S7.5 13.84 7.5 22.2c0 8.36 4.65 8.06 4.65 8.06h2.78v-3.88s-.15-4.65 4.58-4.65h7.88s4.43.07 4.43-4.28V10.3S32.5 6 23.8 6Zm-4.4 2.5a1.42 1.42 0 1 1 0 2.84 1.42 1.42 0 0 1 0-2.84Z"
        fill="#3776AB"
      />
      <path
        d="M24.2 42c8.3 0 7.8-3.6 7.8-3.6l-.01-3.74h-7.95v-1.12h11.08S40.5 34.16 40.5 25.8c0-8.36-4.65-8.06-4.65-8.06h-2.78v3.88s.15 4.65-4.58 4.65h-7.88s-4.43-.07-4.43 4.28v7.15S15.5 42 24.2 42Zm4.4-2.5a1.42 1.42 0 1 1 0-2.84 1.42 1.42 0 0 1 0 2.84Z"
        fill="#F59E0B"
      />
    </svg>
  );
}

export function JavaEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M21.5 7.5c2.2 2.4-2.4 4.8-1 7.8.8 1.6 3.3 2.5 2 5.2"
        stroke="#EA580C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M27.5 6c2 2.2-1.8 4.2-.8 6.8.7 1.7 2.8 2.6 1.6 5.2"
        stroke="#F97316"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M15 24.5h17.5c0 6-3.9 10.5-8.75 10.5S15 30.5 15 24.5Z"
        fill="#E0E7FF"
        stroke="#3B82F6"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32.5 25.8h2.6a3.1 3.1 0 0 1 0 6.2h-3.1"
        stroke="#3B82F6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M13 38.2c3.5 1.8 18.5 1.8 22 0"
        stroke="#2563EB"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M16 41.5c3.5 1.2 12.5 1.2 16 0"
        stroke="#EA580C"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TrophyVisual({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sqTrophyGold" x1="18" y1="12" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="sqTrophyBase" x1="24" y1="52" x2="48" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>
      <circle cx="36" cy="36" r="30" fill="#DDD6FE" fillOpacity="0.35" />
      <path
        d="M22 20h-5.5c-1.8 0-3 1.4-2.8 3.2.5 4.8 3.2 8.9 8.3 10.3"
        stroke="#F59E0B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M50 20h5.5c1.8 0 3 1.4 2.8 3.2-.5 4.8-3.2 8.9-8.3 10.3"
        stroke="#F59E0B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M22 15.5C22 14.1 23.1 13 24.5 13h23c1.4 0 2.5 1.1 2.5 2.5V27c0 8-6 14.5-14 14.5S22 35 22 27V15.5Z"
        fill="url(#sqTrophyGold)"
      />
      <path
        d="M27.5 18.5c0 4.5.8 11 4.5 15.5"
        stroke="#FEF9C3"
        strokeOpacity="0.7"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect x="32.5" y="40.5" width="7" height="10" rx="2" fill="#D97706" />
      <rect x="24" y="50" width="24" height="5.5" rx="2.5" fill="url(#sqTrophyBase)" />
      <rect x="21" y="55.5" width="30" height="4.5" rx="2.2" fill="#92400E" fillOpacity="0.85" />
    </svg>
  );
}

export function WelcomeDeveloperIllustration({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 340 190" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sqBannerLaptop" x1="90" y1="100" x2="210" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
        <linearGradient id="sqCodeCard" x1="112" y1="26" x2="174" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5B21B6" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
        <linearGradient id="sqHoodie" x1="185" y1="86" x2="285" y2="185" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#312E81" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
      </defs>

      {/* Soft ambient shapes */}
      <circle cx="255" cy="92" r="78" fill="#C7D2FE" fillOpacity="0.35" />
      <circle cx="135" cy="110" r="54" fill="#DDD6FE" fillOpacity="0.3" />

      {/* Floating code badge */}
      <g transform="rotate(-6 140 55)">
        <rect x="114" y="28" width="54" height="54" rx="14" fill="url(#sqCodeCard)" />
        <rect
          x="114"
          y="28"
          width="54"
          height="54"
          rx="14"
          stroke="#A5B4FC"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <text
          x="141"
          y="62"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fontSize="20"
        >
          &lt;/&gt;
        </text>
      </g>

      {/* Floating decorative bracket chip */}
      <rect x="74" y="64" width="28" height="28" rx="8" fill="#FFFFFF" fillOpacity="0.8" />
      <text
        x="88"
        y="83"
        textAnchor="middle"
        fill="#6D28D9"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="700"
        fontSize="12"
      >
        {'{ }'}
      </text>

      {/* Developer figure */}
      {/* Hair / Head */}
      <circle cx="242" cy="54" r="21" fill="#FDBA74" />
      <path
        d="M222 50c1-14 14-24 28-21 9 2 16 10 15 21-3-6-8-9-15-9-6 0-12 3-17 7-3 2-7 3-11 2Z"
        fill="#1E1B4B"
      />
      <circle cx="236" cy="54" r="1.8" fill="#1E1B4B" />
      <circle cx="248" cy="54" r="1.8" fill="#1E1B4B" />
      <path
        d="M238 62c2.5 2 6.5 2 9 0"
        stroke="#9A3412"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Neck */}
      <rect x="235" y="72" width="14" height="14" rx="6" fill="#FDBA74" />

      {/* Hoodie torso */}
      <path
        d="M188 186c4-54 20-96 54-96s50 42 54 96H188Z"
        fill="url(#sqHoodie)"
      />
      <path
        d="M226 90c6 10 26 10 32 0"
        stroke="#6366F1"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <text
        x="246"
        y="150"
        textAnchor="middle"
        fill="#E0E7FF"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="700"
        fontSize="16"
      >
        &lt;/&gt;
      </text>

      {/* Arms / hands typing */}
      <path
        d="M206 118l-28 42h34"
        stroke="#312E81"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="176" cy="164" r="8" fill="#FDBA74" />
      <circle cx="212" cy="166" r="8" fill="#FDBA74" />

      {/* Laptop screen tilted toward developer */}
      <path
        d="M96 106c0-4 3-7 7-7h84c4 0 8 3 9 7l14 70H110l-14-70Z"
        fill="url(#sqBannerLaptop)"
      />
      <path
        d="M104 106h82l12 62h-82l-12-62Z"
        fill="#475569"
        fillOpacity="0.45"
      />
      <rect x="88" y="176" width="136" height="10" rx="5" fill="#CBD5E1" />
    </svg>
  );
}

export function AchievementShieldEmblem({
  badgeId,
  unlocked,
  size = 'md',
}: {
  badgeId: string;
  unlocked: boolean;
  size?: 'sm' | 'md';
}) {
  const dim = size === 'sm' ? 'w-14 h-14' : 'w-16 h-16';

  if (!unlocked) {
    return (
      <div className={`${dim} relative flex items-center justify-center`}>
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M32 6L12 14v17c0 13.5 8.5 23.8 20 27 11.5-3.2 20-13.5 20-27V14L32 6Z"
            fill="#E2E8F0"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <path
            d="M32 11L17 17v13.5c0 10.2 6.3 18 15 20.6 8.7-2.6 15-10.4 15-20.6V17L32 11Z"
            fill="#CBD5E1"
            fillOpacity="0.45"
          />
        </svg>
        <Lock className="w-5 h-5 text-slate-500 absolute" />
      </div>
    );
  }

  switch (badgeId) {
    case 'first_step':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={dim} aria-hidden="true">
          <path
            d="M32 6L12 14v17c0 13.5 8.5 23.8 20 27 11.5-3.2 20-13.5 20-27V14L32 6Z"
            fill="#FEF3C7"
            stroke="#F59E0B"
            strokeWidth="2.5"
          />
          <circle cx="32" cy="31" r="15" fill="#F59E0B" />
          <path
            d="M32 21l2.8 5.7 6.3.9-4.5 4.4 1.1 6.2-5.7-3-5.7 3 1.1-6.2-4.5-4.4 6.3-.9L32 21Z"
            fill="#FEF3C7"
          />
        </svg>
      );
    case 'python_explorer':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={dim} aria-hidden="true">
          <path
            d="M32 6L12 14v17c0 13.5 8.5 23.8 20 27 11.5-3.2 20-13.5 20-27V14L32 6Z"
            fill="#DBEAFE"
            stroke="#3B82F6"
            strokeWidth="2.5"
          />
          <g transform="translate(15 14) scale(0.7)">
            <path
              d="M23.8 6C15.5 6 16 9.6 16 9.6l.01 3.74h7.95v1.12H12.88S7.5 13.84 7.5 22.2c0 8.36 4.65 8.06 4.65 8.06h2.78v-3.88s-.15-4.65 4.58-4.65h7.88s4.43.07 4.43-4.28V10.3S32.5 6 23.8 6Z"
              fill="#2563EB"
            />
            <path
              d="M24.2 42c8.3 0 7.8-3.6 7.8-3.6l-.01-3.74h-7.95v-1.12h11.08S40.5 34.16 40.5 25.8c0-8.36-4.65-8.06-4.65-8.06h-2.78v3.88s.15 4.65-4.58 4.65h-7.88s-4.43-.07-4.43 4.28v7.15S15.5 42 24.2 42Z"
              fill="#F59E0B"
            />
          </g>
        </svg>
      );
    case 'seven_day_streak':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={dim} aria-hidden="true">
          <path
            d="M32 6L12 14v17c0 13.5 8.5 23.8 20 27 11.5-3.2 20-13.5 20-27V14L32 6Z"
            fill="#FFEDD5"
            stroke="#EA580C"
            strokeWidth="2.5"
          />
          <path
            d="M33.5 18c1.5 6-5.5 8.5-5.5 14.5 0 4.4 3.4 7.5 7.5 7.5 4.4 0 7.5-3.4 7.5-7.8 0-4.7-3.4-8.9-9.5-14.2Z"
            fill="#EA580C"
          />
          <path
            d="M33 27.5c.4 2.5-2.5 4-2.5 6.8 0 2.1 1.6 3.7 3.7 3.7s3.8-1.6 3.8-3.8c0-2.2-1.8-4.4-5-6.7Z"
            fill="#FDE047"
          />
        </svg>
      );
    case 'java_explorer':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={dim} aria-hidden="true">
          <path
            d="M32 6L12 14v17c0 13.5 8.5 23.8 20 27 11.5-3.2 20-13.5 20-27V14L32 6Z"
            fill="#E0E7FF"
            stroke="#4F46E5"
            strokeWidth="2.5"
          />
          <g transform="translate(15 14) scale(0.72)">
            <path d="M15 24.5h17.5c0 6-3.9 10.5-8.75 10.5S15 30.5 15 24.5Z" fill="#4F46E5" />
            <path d="M13 38.2c3.5 1.8 18.5 1.8 22 0" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'quiz_master':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={dim} aria-hidden="true">
          <path
            d="M32 6L12 14v17c0 13.5 8.5 23.8 20 27 11.5-3.2 20-13.5 20-27V14L32 6Z"
            fill="#EDE9FE"
            stroke="#7C3AED"
            strokeWidth="2.5"
          />
          <circle cx="32" cy="31" r="12" stroke="#7C3AED" strokeWidth="3" />
          <circle cx="32" cy="31" r="6" fill="#7C3AED" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={dim} aria-hidden="true">
          <path
            d="M32 6L12 14v17c0 13.5 8.5 23.8 20 27 11.5-3.2 20-13.5 20-27V14L32 6Z"
            fill="#D1FAE5"
            stroke="#10B981"
            strokeWidth="2.5"
          />
          <path
            d="M24 31.5l5.5 5.5L41 25.5"
            stroke="#059669"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
