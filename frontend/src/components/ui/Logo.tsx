import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { resolveImageUrl } from '@/lib/utils';

interface LogoProps {
  logoUrl?: string;
  siteName?: string;
  inverted?: boolean;
  href?: string;
}

export const Logo: React.FC<LogoProps> = ({
  logoUrl,
  siteName = 'ALL INTERNATIONAL JOBS',
  inverted = false,
  href = '/',
}) => {
  const resolved = resolveImageUrl(logoUrl) || '/images/logo.png';
  const words = (siteName || 'ALL INTERNATIONAL JOBS').trim().split(/\s+/);
  const lastWord = words.length > 1 ? words.pop() : '';
  const firstLine = words.join(' ');

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 shrink-0 focus:outline-none"
    >
      <Image
        src={resolved}
        alt={siteName}
        width={44}
        height={44}
        sizes="44px"
        className={`h-10 w-10 sm:h-11 sm:w-11 shrink-0 object-contain ${
          inverted ? 'rounded-full bg-white p-0.5' : ''
        }`}
      />
      <div className="flex flex-col leading-none">
        <span
          className={`text-xs sm:text-[13px] font-extrabold tracking-wide ${
            inverted ? 'text-white' : 'text-brand-navy'
          }`}
        >
          {firstLine || lastWord}
        </span>
        {firstLine && lastWord && (
          <span
            className={`text-xs sm:text-[13px] font-extrabold tracking-widest mt-0.5 ${
              inverted ? 'text-[#7CC4FF]' : 'text-brand-primary'
            }`}
          >
            {lastWord}
          </span>
        )}
      </div>
    </Link>
  );
};
