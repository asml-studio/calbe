import React from 'react';
import {
  ChevronRight,
  Calculator,
  Activity,
  Landmark,
  Wallet,
  Calendar,
  Percent,
  Scale,
  Binary,
  TrendingUp
} from 'lucide-react';
import { ToolId } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

export interface ExploreCalculatorItem {
  id: ToolId;
  icon: React.ElementType;
}

export const EXPLORE_CALCULATOR_TOOLS: ExploreCalculatorItem[] = [
  { id: 'basic', icon: Calculator },
  { id: 'bmi', icon: Activity },
  { id: 'loan', icon: Landmark },
  { id: 'salary', icon: Wallet },
  { id: 'age', icon: Calendar },
  { id: 'percentage', icon: Percent },
  { id: 'unit', icon: Scale },
  { id: 'trigonometry', icon: Binary },
  { id: 'compound', icon: TrendingUp }
];

interface ExploreMoreSectionProps {
  onOpenGeminiDrawer: (toolId: ToolId) => void;
}

export const ExploreMoreSection: React.FC<ExploreMoreSectionProps> = ({
  onOpenGeminiDrawer
}) => {
  const { t } = useLanguage();

  return (
    <section
      id="explore-more-section"
      aria-label={t.exploreMoreTitle}
      className="pt-7 border-t border-slate-200 dark:border-[#232833] space-y-4"
    >
      <div>
        <h2
          className="text-base sm:text-lg font-bold tracking-tight leading-snug"
          style={{ color: 'var(--app-text-primary, #111827)' }}
        >
          {t.exploreMoreTitle}
        </h2>
        <p
          className="text-xs sm:text-sm mt-0.5"
          style={{ color: 'var(--app-text-muted, #6b7280)' }}
        >
          {t.exploreMoreSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {EXPLORE_CALCULATOR_TOOLS.map((item) => {
          const title = t.toolNames[item.id] || item.id;
          const description = t.toolDescriptions[item.id] || '';
          const Icon = item.icon;
          return (
            <button
              type="button"
              key={item.id}
              id={`explore-card-${item.id}`}
              onClick={() => onOpenGeminiDrawer(item.id)}
              className="group flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border text-left transition-colors cursor-pointer hover:border-slate-300 dark:hover:border-slate-600"
              style={{
                backgroundColor: 'var(--app-surface, #ffffff)',
                borderColor: 'var(--app-border, #e5e7eb)',
              }}
            >
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <Icon className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <div
                    className="text-xs sm:text-[13px] font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate"
                    style={{ color: 'var(--app-text-primary, #111827)' }}
                  >
                    {title}
                  </div>
                  <p
                    className="text-[11.5px] leading-snug line-clamp-1 mt-0.5"
                    style={{ color: 'var(--app-text-muted, #6b7280)' }}
                  >
                    {description}
                  </p>
                </div>
              </div>

              <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          );
        })}
      </div>
    </section>
  );
};
