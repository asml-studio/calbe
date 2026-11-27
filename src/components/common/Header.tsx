import React from 'react';
import { ToolId } from '../../types';
import { LanguageSelector } from './LanguageSelector';
import { CurrencySelector } from './CurrencySelector';
import { AppLogo } from './AppLogo';
import { useLanguage } from '../../context/LanguageContext';

interface HeaderProps {
  currentToolId: ToolId;
  onSelectTool: (id: ToolId) => void;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onOpenTerms?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSelectTool,
  isSidebarOpen,
  onToggleSidebar,
}) => {
  const { t } = useLanguage();

  return (
    <>
      <header 
        id="main-header" 
        className="sticky top-0 z-30 flex items-center justify-between px-3 sm:px-6 h-16 backdrop-blur-md border-b transition-colors duration-200"
        style={{
          backgroundColor: 'var(--app-header-bg, rgba(255, 255, 255, 0.95))',
          borderColor: 'var(--app-border, #e2e8f0)'
        }}
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            id="sidebar-toggle-btn"
            onClick={onToggleSidebar}
            aria-label="Toggle Sidebar"
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          >
            <div className="w-5 flex flex-col gap-1 items-start">
              <span className={`h-0.5 bg-current rounded-full transition-all duration-300 ${isSidebarOpen ? 'w-5' : 'w-5'}`} />
              <span className={`h-0.5 bg-current rounded-full transition-all duration-300 ${isSidebarOpen ? 'w-3.5' : 'w-5'}`} />
              <span className={`h-0.5 bg-current rounded-full transition-all duration-300 ${isSidebarOpen ? 'w-4' : 'w-5'}`} />
            </div>
          </button>

          {/* Logo branding */}
          <div 
            onClick={() => onSelectTool('basic')}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center group-hover:scale-105 group-hover:rotate-1 transition-all duration-300">
              <AppLogo className="w-full h-full drop-shadow-md" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span 
                  className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900"
                  aria-label="Web Calculator"
                >
                  <span>Web</span>
                  <span className="ml-1.5 font-bold text-slate-900">Calculator</span>
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block -mt-0.5">{t.siteSubtitle}</p>
            </div>
          </div>
        </div>

        {/* Right: Currency Selector & Language Switcher */}
        <div className="flex items-center gap-3 sm:gap-4">
          <CurrencySelector variant="header" />
          <LanguageSelector variant="header" />
        </div>
      </header>
    </>
  );
};
