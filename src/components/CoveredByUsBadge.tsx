import { useId, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface CoveredByUsBadgeProps {
  headline?: string;
  align?: 'left' | 'right';
}

export function CoveredByUsBadge({
  headline,
  align = 'left',
}: CoveredByUsBadgeProps) {
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const tooltipId = useId();
  const detailText =
    headline?.trim() || 'Topic matches recent SAYS (says.com) coverage.';

  const positionClass = align === 'right' ? 'right-0' : 'left-0';

  return (
    <span
      className="relative inline-flex items-center group/covered"
      onMouseLeave={() => setPinnedOpen(false)}
    >
      <button
        type="button"
        aria-describedby={tooltipId}
        aria-label={`Already Covered by Us: ${detailText}`}
        onClick={(e) => {
          e.stopPropagation();
          setPinnedOpen((prev) => !prev);
        }}
        onBlur={() => setPinnedOpen(false)}
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant text-[11px] leading-[16px] font-medium whitespace-nowrap shrink-0 cursor-help transition-colors duration-150 hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-secondary"
      >
        <CheckCircle2
          className="w-3 h-3 text-on-surface-variant/80 shrink-0"
          aria-hidden="true"
        />
        <span>Already Covered by Us</span>
      </button>

      <span
        id={tooltipId}
        role="tooltip"
        className={`absolute ${positionClass} top-full mt-1.5 w-64 max-w-[calc(100vw-3rem)] rounded-lg bg-on-surface text-surface-container-lowest px-3 py-2 shadow-lg z-30 text-left pointer-events-none transition-all duration-150 ${
          pinnedOpen
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-0.5 group-hover/covered:opacity-100 group-hover/covered:translate-y-0 group-focus-within/covered:opacity-100 group-focus-within/covered:translate-y-0'
        }`}
      >
        <span className="block text-[11px] leading-[14px] font-semibold text-surface-dim mb-0.5">
          Matched on says.com
        </span>
        <span className="block text-[12px] leading-[17px] font-normal text-surface-container-lowest">
          {detailText}
        </span>
      </span>
    </span>
  );
}
