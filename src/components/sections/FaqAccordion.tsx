import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import type { FaqItem } from '@/src/constants';
import { cn } from '@/src/lib/utils';

interface FaqAccordionProps {
  items: FaqItem[];
  defaultOpenIndex?: number | null;
}

export function FaqAccordion({ items, defaultOpenIndex = 0 }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const baseId = useId();

  if (items.length === 0) return null;

  return (
    <div className="bg-surface-low border border-surface-border rounded-xl divide-y divide-surface-border">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const buttonId = `${baseId}-faq-btn-${item.id}`;
        const panelId = `${baseId}-faq-panel-${item.id}`;

        return (
          <div key={item.id} className="px-6 sm:px-8">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="w-full flex items-center justify-between py-6 text-left gap-6 group cursor-pointer focus-visible:outline-primary"
            >
              <span className="text-base sm:text-lg font-display font-bold text-dark group-hover:text-primary transition-colors">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  'w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors duration-150',
                  isOpen
                    ? 'bg-dark border-dark text-white'
                    : 'bg-surface border-surface-border text-dark'
                )}
              >
                {isOpen ? <Minus size={15} /> : <Plus size={15} />}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 space-y-3"
            >
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-3xl">
                {item.answer}
              </p>
              {item.links && item.links.length > 0 && (
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {item.links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
