import React from 'react';
import { ToolId } from '../../types';
import { TOOLS_CONFIG } from '../../data/toolsData';
import { useLanguage } from '../../context/LanguageContext';

interface GlobalFooterEcosystemProps {
  onSelectTool: (id: ToolId) => void;
  onOpenTerms: () => void;
  onOpenGemini?: () => void;
}

interface DirectoryColumn {
  titleVi: string;
  titleEn: string;
  items: { id: ToolId; labelVi?: string; labelEn?: string }[];
}

const DIRECTORY_COLUMNS: DirectoryColumn[] = [
  {
    titleVi: 'Tài chính & Khoản vay',
    titleEn: 'Finance & Loans',
    items: [
      { id: 'mortgage' },
      { id: 'autoloan' },
      { id: 'loan' },
      { id: 'interest' },
      { id: 'compound' },
      { id: 'payment' },
      { id: 'retirement' },
      { id: 'amortization' },
      { id: 'investment' },
      { id: 'salary' }
    ]
  },
  {
    titleVi: 'Sức khỏe & Thể hình',
    titleEn: 'Health & Fitness',
    items: [
      { id: 'bmi' },
      { id: 'calorie' },
      { id: 'bodyfat' },
      { id: 'bmr' },
      { id: 'idealweight' },
      { id: 'pregnancy' },
      { id: 'pace' },
      { id: 'armybodyfat' },
      { id: 'healthyweight' },
      { id: 'ovulation' }
    ]
  },
  {
    titleVi: 'Toán học & Thống kê',
    titleEn: 'Math & Statistics',
    items: [
      { id: 'basic' },
      { id: 'fraction' },
      { id: 'root' },
      { id: 'exponent' },
      { id: 'log' },
      { id: 'quadratic' },
      { id: 'slope' },
      { id: 'standarddeviation' },
      { id: 'meanmedianmode' },
      { id: 'probability' }
    ]
  },
  {
    titleVi: 'Hình học & Chuyển đổi',
    titleEn: 'Geometry & Converters',
    items: [
      { id: 'area' },
      { id: 'volume' },
      { id: 'perimeter' },
      { id: 'circle' },
      { id: 'righttriangle' },
      { id: 'triangle' },
      { id: 'trigonometry' },
      { id: 'concrete' },
      { id: 'unit' },
      { id: 'currency' }
    ]
  }
];

export const GlobalFooterEcosystem: React.FC<GlobalFooterEcosystemProps> = ({
  onSelectTool
}) => {
  const { language, t } = useLanguage();
  const isVi = language === 'vi';

  const handleToolClick = (toolId: ToolId) => {
    onSelectTool(toolId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="global-footer-ecosystem"
      aria-label={isVi ? 'Danh mục công cụ tính toán' : 'Calculator Directory'}
      className="w-full max-w-5xl mx-auto mt-10 pt-8 border-t border-slate-200 dark:border-[#232833] transition-colors"
    >
      <div className="pb-6">
        <h2 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {isVi ? 'Danh mục công cụ tính toán' : 'Calculator Directory'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {isVi
            ? 'Truy cập nhanh các công cụ tài chính, sức khỏe, toán học và chuyển đổi đơn vị.'
            : 'Quick access to financial, health, math, geometry, and unit conversion tools.'}
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-xs sm:text-[13px]">
        {DIRECTORY_COLUMNS.map((col) => (
          <div key={col.titleEn} className="space-y-2.5">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-[13px]">
              {isVi ? col.titleVi : col.titleEn}
            </h3>
            <ul className="space-y-2">
              {col.items.map(({ id }) => {
                const label = t.toolNames[id] || TOOLS_CONFIG[id]?.name || id;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => handleToolClick(id)}
                      className="text-left text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-sky-300 transition-colors cursor-pointer w-full leading-snug"
                    >
                      {label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
