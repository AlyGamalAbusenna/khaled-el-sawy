import {OFFICIAL_SOCIAL_ACCOUNTS, OfficialSocialAccount} from '../data/socials';

interface SocialBarProps {
  size?: 'sm' | 'md' | 'lg';
}

function ColoredSocialBadge({
  id,
  size,
}: {
  id: OfficialSocialAccount['id'];
  size: 'sm' | 'md' | 'lg';
}) {
  const dim =
    size === 'sm'
      ? 'h-9 w-9 rounded-[10px]'
      : size === 'lg'
        ? 'h-12 w-12 rounded-2xl'
        : 'h-10 w-10 rounded-xl';
  const iconDim = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  if (id === 'instagram') {
    return (
      <span
        className={`inline-flex ${dim} items-center justify-center text-white shadow-sm transition-transform duration-150 group-hover:scale-105`}
        style={{
          background:
            'radial-gradient(circle at 30% 107%, #FDF497 0%, #FDF497 5%, #FD5949 45%, #D6249F 60%, #285AEB 90%)',
        }}
      >
        <svg
          viewBox="0 0 24 24"
          className={`${iconDim} fill-none stroke-current`}
          strokeWidth="2.1"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      </span>
    );
  }

  if (id === 'facebook') {
    return (
      <span
        className={`inline-flex ${dim} items-center justify-center bg-[#1877F2] text-white shadow-sm transition-transform duration-150 group-hover:scale-105`}
      >
        <svg viewBox="0 0 24 24" className={`${iconDim} fill-current`}>
          <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
        </svg>
      </span>
    );
  }

  if (id === 'x') {
    return (
      <span
        className={`inline-flex ${dim} items-center justify-center bg-[#111418] text-white ring-1 ring-white/20 shadow-sm transition-transform duration-150 group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 24 24"
          className={
            size === 'sm' ? 'h-3.5 w-3.5 fill-current' : 'h-4 w-4 fill-current'
          }
        >
          <path d="M18.2 3h3l-6.6 7.5L22.3 21h-6.1l-4.8-6.2L6 21H3l7-8L2.6 3h6.2l4.3 5.7L18.2 3zm-1.1 16.2h1.7L7.9 4.7H6.1l11 14.5z" />
        </svg>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex ${dim} items-center justify-center bg-[#F5C518] text-[#111418] shadow-sm transition-transform duration-150 group-hover:scale-105`}
    >
      <span
        className={`font-display font-black tracking-tighter ${
          size === 'sm' ? 'text-[10.5px]' : 'text-[12px]'
        }`}
      >
        IMDb
      </span>
    </span>
  );
}

/* Frozen compact vertical glass social bar pinned on the RIGHT edge */
export function FrozenRightSocialRail() {
  return (
    <aside
      aria-label="حسابات خالد الصاوي الرسمية"
      className="glass-rail fixed right-2.5 top-1/2 z-35 hidden -translate-y-1/2 gap-1.5 rounded-[15px] p-1.5 md:grid lg:right-3.5"
    >
      {OFFICIAL_SOCIAL_ACCOUNTS.map((account) => (
        <a
          key={account.id}
          href={account.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={account.platform}
          className="group relative flex h-10 w-10 items-center justify-center rounded-[10px] transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#E8A84C]"
        >
          <ColoredSocialBadge id={account.id} size="sm" />
          <span
            dir="ltr"
            className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-[#E8A84C]/35 bg-[#0A2B33] px-2.5 py-1 text-[11px] font-bold text-[#FFF8EC] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            {account.platform}
          </span>
        </a>
      ))}
    </aside>
  );
}

/* Inline colored social icons bar (mobile hero & footer) */
export default function SocialBar({size = 'md'}: SocialBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {OFFICIAL_SOCIAL_ACCOUNTS.map((account) => (
        <a
          key={account.id}
          href={account.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={account.platform}
          title={account.platform}
          className="group inline-flex items-center justify-center rounded-xl focus-visible:ring-2 focus-visible:ring-[#E8A84C]"
        >
          <ColoredSocialBadge id={account.id} size={size} />
        </a>
      ))}
    </div>
  );
}
