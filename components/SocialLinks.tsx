import { ComponentType } from 'react';

type SocialTone = 'dark' | 'light';
type SocialSize = 'sm' | 'md';

interface SocialLink {
  label: string;
  href: string;
  /** Brand accent used for hover states */
  hoverClass: string;
  Icon: ComponentType<{ className?: string }>;
}

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.026 4.388 11.02 10.125 11.927v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.971h-1.513c-1.49 0-1.956.93-1.956 1.886v2.264h3.328l-.532 3.49h-2.796v8.437C19.612 23.094 24 18.1 24 12.073z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.415.56.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.053 1.17-.249 1.805-.413 2.227-.217.562-.477.96-.896 1.382-.42.418-.822.679-1.382.896-.422.164-1.057.36-2.227.413-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.053-1.805-.249-2.227-.413a3.81 3.81 0 01-1.382-.896 3.744 3.744 0 01-.896-1.382c-.164-.422-.36-1.057-.413-2.227-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.053-1.17.249-1.805.413-2.227.217-.562.478-.96.896-1.382.42-.418.82-.679 1.382-.896.422-.164 1.057-.36 2.227-.413 1.266-.058 1.646-.07 4.85-.07M12 0C8.741 0 8.332.014 7.052.072 5.775.132 4.904.333 4.14.63a5.9 5.9 0 00-2.129 1.384A5.9 5.9 0 00.63 4.14C.333 4.905.131 5.775.072 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.06 1.277.261 2.148.558 2.913a5.9 5.9 0 001.384 2.126 5.86 5.86 0 002.126 1.384c.766.296 1.636.499 2.913.558C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 1.277-.06 2.148-.262 2.913-.558a5.9 5.9 0 002.126-1.384 5.86 5.86 0 001.384-2.126c.296-.765.499-1.636.558-2.913.058-1.28.072-1.689.072-4.948 0-3.259-.014-3.667-.072-4.947-.06-1.277-.262-2.149-.558-2.913a5.9 5.9 0 00-1.384-2.126A5.847 5.847 0 0019.86.63c-.765-.297-1.636-.498-2.913-.558C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GoogleIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    {/* Monochrome (currentColor) at rest, brand colours on hover — matches the other icons */}
    <path className="fill-current transition-colors duration-200 group-hover:fill-[#4285F4]" d="M23.52 12.273c0-.851-.076-1.67-.218-2.455H12v4.642h6.458a5.52 5.52 0 01-2.394 3.622v3.01h3.878c2.269-2.09 3.578-5.166 3.578-8.819z" />
    <path className="fill-current transition-colors duration-200 group-hover:fill-[#34A853]"d="M12 24c3.24 0 5.956-1.075 7.942-2.908l-3.878-3.01c-1.075.72-2.45 1.145-4.064 1.145-3.125 0-5.77-2.11-6.715-4.946H1.276v3.11A11.996 11.996 0 0012 24z" />
    <path className="fill-current transition-colors duration-200 group-hover:fill-[#FBBC05]"d="M5.285 14.281A7.212 7.212 0 014.909 12c0-.792.136-1.561.376-2.281V6.609H1.276A11.996 11.996 0 000 12c0 1.936.464 3.769 1.276 5.391l4.009-3.11z" />
    <path className="fill-current transition-colors duration-200 group-hover:fill-[#EA4335]"d="M12 4.773c1.763 0 3.345.606 4.59 1.796l3.442-3.442C17.951 1.19 15.235 0 12 0A11.996 11.996 0 001.276 6.609l4.009 3.11C6.23 6.883 8.875 4.773 12 4.773z" />
  </svg>
);

const socials: SocialLink[] = [
  {
    label: "Follow Rosalind's Tuition on Facebook",
    href: 'https://www.facebook.com/people/Rosalinds-Tuition/61562163959929/?locale=en_GB',
    hoverClass: 'hover:text-[#1877F2] hover:border-[#1877F2]/50 hover:bg-[#1877F2]/10',
    Icon: FacebookIcon,
  },
  {
    label: "Follow Rosalind's Tuition on Instagram",
    href: 'https://www.instagram.com/rosalindstuition/',
    hoverClass: 'hover:text-[#E1306C] hover:border-[#E1306C]/50 hover:bg-[#E1306C]/10',
    Icon: InstagramIcon,
  },
  {
    label: 'Connect with Rosalind Reindorp on LinkedIn',
    href: 'https://www.linkedin.com/in/rosalind-reindorp-49a3a971/',
    hoverClass: 'hover:text-[#0A66C2] hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/10',
    Icon: LinkedInIcon,
  },
  {
    label: "See Rosalind's Tuition on Google",
    href: 'https://share.google/0GOxgybQ0mIFL9dUt',
    hoverClass: 'hover:text-[#4285F4] hover:border-[#4285F4]/50 hover:bg-[#4285F4]/10',
    Icon: GoogleIcon,
  },
];

interface SocialLinksProps {
  tone?: SocialTone;
  size?: SocialSize;
  className?: string;
}

export default function SocialLinks({ tone = 'dark', size = 'md', className = '' }: SocialLinksProps) {
  const base =
    tone === 'dark'
      ? 'border-white/10 bg-white/[0.04] text-gray-200'
      : 'border-gray-200 bg-white text-gray-600 shadow-sm';

  const sizeClasses = size === 'sm' ? 'h-10 w-10' : 'h-11 w-11';
  const iconSize = size === 'sm' ? 'h-5 w-5' : 'h-[22px] w-[22px]';

  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socials.map(({ label, href, hoverClass, Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={`group inline-flex items-center justify-center rounded-xl border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${sizeClasses} ${base} ${hoverClass}`}
          >
            <Icon className={`${iconSize} transition-transform duration-200 group-hover:scale-110`} />
          </a>
        </li>
      ))}
    </ul>
  );
}
