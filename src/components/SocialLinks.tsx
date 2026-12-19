import React from 'react';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/servicesData';
import { SocialLinkItem } from '../types';

interface SocialLinksProps {
  variant?: 'light' | 'dark';
  showLabels?: boolean;
}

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
};

/**
 * Reusable social media links list for Facebook, Instagram, and LinkedIn.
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
