import React from 'react';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/servicesData';
import { SocialLinkItem } from '../types';

interface SocialLinksProps {
  variant?: 'light' | 'dark';
  showLabels?: boolean;
}

const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.69a8.16 8.16 0 0 0 4.77 1.52V6.79a4.85 4.85 0 0 1-1.84-.1Z" />
  </svg>
);

const GoogleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
  </svg>
);

const SOCIAL_STYLE_MAP: Record<
  SocialLinkItem['id'],
  {
    Icon: React.ComponentType<{ className?: string }>;
    lightHover: string;
    darkHover: string;
  }
> = {
  facebook: {
    Icon: Facebook,
    lightHover: 'hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]',
    darkHover: 'hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]',
  },
  instagram: {
    Icon: Instagram,
    lightHover: 'hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F]',
    darkHover: 'hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F]',
  },
  linkedin: {
    Icon: Linkedin,
    lightHover: 'hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]',
    darkHover: 'hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]',
  },
  tiktok: {
    Icon: TikTokIcon,
    lightHover: 'hover:bg-black hover:text-white hover:border-black',
    darkHover: 'hover:bg-black hover:text-white hover:border-slate-500',
  },
  google: {
    Icon: GoogleIcon,
    lightHover: 'hover:bg-[#4285F4] hover:text-white hover:border-[#4285F4]',
    darkHover: 'hover:bg-[#4285F4] hover:text-white hover:border-[#4285F4]',
  },
};

/**
 * Reusable social media and profile links list.
 */
export const SocialLinks: React.FC<SocialLinksProps> = ({
  variant = 'light',
  showLabels = false,
}) => {
  const baseClass =
    variant === 'dark'
      ? 'bg-brand-navy/80 border border-slate-700/80 text-slate-300'
      : 'bg-white border border-slate-200 text-brand-dark shadow-sm';

  const sizeClass = showLabels ? 'px-3.5 py-2.5 gap-2' : 'w-10 h-10 justify-center';

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {SOCIAL_LINKS.map((item) => {
        const { Icon, lightHover, darkHover } = SOCIAL_STYLE_MAP[item.id];
        const hoverClass = variant === 'dark' ? darkHover : lightHover;

        return (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            title={item.ariaLabel}
            className={`inline-flex items-center rounded-xl transition-all duration-200 active:scale-95 ${baseClass} ${sizeClass} ${hoverClass}`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {showLabels && <span className="text-xs font-bold">{item.name}</span>}
          </a>
        );
      })}
    </div>
  );
};
