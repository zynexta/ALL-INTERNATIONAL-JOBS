import React from 'react';
import { Check, Zap } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

interface HeroTrustBadgesProps {
  indicators?: string[];
}

export const HeroTrustBadges: React.FC<HeroTrustBadgesProps> = ({
  indicators = ['Verified Vacancies', 'Regular Updates', 'Easy Application via WhatsApp'],
}) => {
  const icons = [Check, Zap, WhatsAppIcon];

  return (
    <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 pt-1 max-w-2xl">
      {indicators.map((item, idx) => {
        const Icon = icons[idx % icons.length];
        const isWhatsApp = item.toLowerCase().includes('whatsapp');
        const isZap = idx === 1;

        return (
          <div
            key={item}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 xl:px-3 py-1.5 text-[11px] xl:text-xs font-semibold text-blue-50 backdrop-blur-md shadow-sm whitespace-nowrap"
          >
            <span
              className={`flex h-4 w-4 xl:h-5 xl:w-5 shrink-0 items-center justify-center rounded-full ${
                isWhatsApp
                  ? 'bg-brand-success/25 text-[#4ADE80]'
                  : isZap
                  ? 'bg-amber-400/20 text-amber-300'
                  : 'bg-[#16C8F4]/25 text-[#16C8F4]'
              }`}
            >
              <Icon className="h-2.5 w-2.5 xl:h-3 xl:w-3" />
            </span>
            <span>{item}</span>
          </div>
        );
      })}
    </div>
  );
};
