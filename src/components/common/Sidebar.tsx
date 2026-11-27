import React, { useState, useMemo, useEffect } from 'react';
import { 
  ChevronRight,
  ChevronDown,
  Search,
  Command,
  X
} from 'lucide-react';
import { ToolId, ToolCategory } from '../../types';
import { TOOLS_CONFIG } from '../../data/toolsData';
import { ToolIcon } from './ToolIcon';
import { getToolColorTheme } from '../../data/toolColors';
import { useLanguage } from '../../context/LanguageContext';

interface SidebarProps {
  currentToolId: ToolId;
  onSelectTool: (id: ToolId) => void;
  isOpen: boolean;
}

const HOT_TOOL_IDS: ToolId[] = ['basic', 'ai', 'bmi', 'love', 'age', 'time', 'salary'];

interface CategoryDefinition {
  id: 'hot' | ToolCategory;
  nameVi: string;
  nameEn: string;
  shortNameVi?: string;
  shortNameEn?: string;
  color: string;
  badgeBg: string;
  badgeText: string;
}

const CATEGORIES: CategoryDefinition[] = [
  {
    id: 'hot',
    nameVi: 'Phổ biến',
    nameEn: 'Popular',
    shortNameVi: 'Phổ biến',
    shortNameEn: 'Popular',
    color: 'text-slate-500 dark:text-slate-400',
    badgeBg: '',
    badgeText: ''
  },
  {
    id: 'financial',
    nameVi: 'Tài chính & Đầu tư',
    nameEn: 'Finance & Investment',
    shortNameVi: 'Tài chính',
    shortNameEn: 'Finance',
    color: 'text-slate-500 dark:text-slate-400',
    badgeBg: '',
    badgeText: ''
  },
  {
    id: 'fitness',
    nameVi: 'Sức khỏe & Thể hình',
    nameEn: 'Health & Fitness',
    shortNameVi: 'Sức khỏe',
    shortNameEn: 'Health',
    color: 'text-slate-500 dark:text-slate-400',
    badgeBg: '',
    badgeText: ''
  },
  {
    id: 'math',
    nameVi: 'Toán học & Thống kê',
    nameEn: 'Math & Statistics',
    shortNameVi: 'Toán học',
    shortNameEn: 'Math',
    color: 'text-slate-500 dark:text-slate-400',
    badgeBg: '',
    badgeText: ''
  },
  {
    id: 'geometry',
    nameVi: 'Hình học & Đo lường',
    nameEn: 'Geometry & Space',
    shortNameVi: 'Hình học',
    shortNameEn: 'Geometry',
    color: 'text-slate-500 dark:text-slate-400',
    badgeBg: '',
    badgeText: ''
  },
  {
    id: 'conversion',
    nameVi: 'Chuyển đổi đơn vị',
    nameEn: 'Unit Conversion',
    shortNameVi: 'Chuyển đổi',
    shortNameEn: 'Conversion',
    color: 'text-slate-500 dark:text-slate-400',
    badgeBg: '',
    badgeText: ''
  },
  {
    id: 'utility',
    nameVi: 'Tiện ích & Đời sống',
    nameEn: 'Utilities & Life',
    shortNameVi: 'Tiện ích',
    shortNameEn: 'Utilities',
    color: 'text-slate-500 dark:text-slate-400',
    badgeBg: '',
    badgeText: ''
  },
  {
    id: 'knowledge',
    nameVi: 'Thông tin & Pháp lý',
    nameEn: 'Information & Legal',
    shortNameVi: 'Pháp lý',
    shortNameEn: 'Legal',
    color: 'text-slate-500 dark:text-slate-400',
    badgeBg: '',
    badgeText: ''
  }
];

export const Sidebar: React.FC<SidebarProps> = ({
  currentToolId,
  onSelectTool,
  isOpen
}) => {
  const { language, t } = useLanguage();
  const isVi = language === 'vi';

  // Category filter state ('all' or specific category)
  const [selectedCategory, setSelectedCategory] = useState<'hot' | ToolCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Search Modal state (Command Palette under web logo)
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchModalQuery, setSearchModalQuery] = useState('');
  const [modalSelectedIndex, setModalSelectedIndex] = useState(0);

  // Global Keyboard shortcut listener for Ctrl+K / ⌘K and Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Track open/collapsed categories: only 'hot' is expanded by default, all 6 other categories are collapsed
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({
    financial: true,
    fitness: true,
    math: true,
    geometry: true,
    conversion: true,
    utility: true,
    hot: false
  });

  const toggleCategory = (catId: string) => {
    setCollapsedCategories(prev => {
      const currentVal = catId === 'hot' ? (prev['hot'] ?? false) : (prev[catId] ?? true);
      return {
        ...prev,
        [catId]: !currentVal
      };
    });
  };

  const tools = useMemo(() => Object.values(TOOLS_CONFIG), []);

  // Featured Hot Calculators
  const hotTools = useMemo(() => {
    return HOT_TOOL_IDS
      .map(id => tools.find(t => t.id === id))
      .filter(Boolean) as typeof tools;
  }, [tools]);

  // Filter tools for Command Palette Modal (matching Image 2)
  const modalFilteredTools = useMemo(() => {
    const q = searchModalQuery.toLowerCase().trim();
    if (!q) return tools;
    return tools.filter(tool => {
      const localizedName = (t.toolNames[tool.id] || tool.name).toLowerCase();
      const localizedShort = (t.toolShortNames[tool.id] || tool.shortName || '').toLowerCase();
      const localizedDesc = (t.toolDescriptions[tool.id] || tool.description || '').toLowerCase();
      const id = tool.id.toLowerCase();
      return (
        localizedName.includes(q) ||
        localizedShort.includes(q) ||
        localizedDesc.includes(q) ||
        id.includes(q)
      );
    });
  }, [tools, searchModalQuery, t]);

  useEffect(() => {
    setModalSelectedIndex(0);
  }, [searchModalQuery]);

  // Filter tools by search query if any
  const filteredTools = useMemo(() => {
    if (!searchQuery.trim()) return tools;
    const q = searchQuery.toLowerCase().trim();
    return tools.filter(tool => {
      const name = (t.toolNames[tool.id] || tool.name).toLowerCase();
      const short = (t.toolShortNames[tool.id] || tool.shortName || '').toLowerCase();
      const id = tool.id.toLowerCase();
      return name.includes(q) || short.includes(q) || id.includes(q);
    });
  }, [tools, searchQuery, t]);

  const renderToolButton = (tool: typeof tools[0]) => {
    const isActive = currentToolId === tool.id;
    const localizedName = t.toolNames[tool.id] || tool.name;
    const colorTheme = getToolColorTheme(tool.id);

    return (
      <button
        key={tool.id}
        id={`sidebar-nav-${tool.id}`}
        onClick={() => onSelectTool(tool.id)}
        title={localizedName}
        className={`w-full group flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors duration-150 cursor-pointer ${
          isActive 
            ? 'sidebar-tool-active bg-slate-100 dark:bg-white/[0.08] text-slate-900 dark:text-white' 
            : 'sidebar-tool-inactive text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-white/[0.04]'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1 pr-2">
          <span className={`sidebar-tool-icon w-6 h-6 flex items-center justify-center shrink-0 ${
            tool.id === 'love'
              ? 'text-rose-500'
              : isActive
                ? 'text-blue-600 dark:text-blue-400'
                : colorTheme.iconColor
          }`}>
            <ToolIcon id={tool.id} className={`w-[17px] h-[17px] ${tool.id === 'love' ? 'text-rose-500 fill-rose-500' : ''}`} />
          </span>
          <span className={`sidebar-tool-label text-[13.5px] leading-snug truncate ${
            isActive ? 'font-semibold text-slate-900 dark:text-white' : 'font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white'
          }`}>
            {localizedName}
          </span>
        </div>
      </button>
    );
  };

  return (
    <>
      <aside 
        id="desktop-sidebar"
      className={`hidden md:flex flex-col shrink-0 border-r transition-all duration-200 ease-out ${
        isOpen ? 'w-72' : 'w-0 -translate-x-full overflow-hidden'
      }`}
      style={{
        backgroundColor: 'var(--app-surface, #ffffff)',
        borderColor: 'var(--app-border, #e5e7eb)'
      }}
    >
      {/* Search & Category Filter Header */}
      <div className="p-3 border-b border-slate-200/80 dark:border-[#232833] space-y-2.5 shrink-0">
        {/* Quick Search Trigger */}
        <button
          id="sidebar-quick-search-trigger"
          type="button"
          onClick={() => {
            setIsSearchModalOpen(true);
            setSearchModalQuery('');
          }}
          className="w-full flex items-center justify-between px-3 py-2 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 hover:bg-slate-100 dark:bg-[#0f1217] dark:hover:bg-[#161a22] hover:text-slate-900 dark:hover:text-slate-200 text-left rounded-lg border border-slate-200 dark:border-[#232833] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 cursor-pointer group"
          title={isVi ? 'Tìm kiếm công cụ tính toán (Ctrl+K / ⌘K)' : 'Quick search calculation tools (Ctrl+K / ⌘K)'}
          aria-label="Quick search calculation tools"
        >
          <div className="flex items-center gap-2 min-w-0 pr-1">
            <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors shrink-0" />
            <span className="truncate">{t.searchPlaceholder || (isVi ? 'Tìm nhanh công cụ...' : 'Quick search calculation tools...')}</span>
          </div>
          <kbd className="inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-[#181c24] text-slate-500 dark:text-slate-400 rounded border border-slate-200 dark:border-[#2c3240] shrink-0">
            <Command className="w-2.5 h-2.5" />K
          </kbd>
        </button>

        {/* Compact Category Filter Strip */}
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5 scrollbar-none text-[11px]">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-2 py-1 rounded-md whitespace-nowrap transition-colors cursor-pointer font-medium tabular-nums ${
              selectedCategory === 'all'
                ? 'sidebar-filter-active bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06]'
            }`}
          >
            {isVi ? 'Tất cả' : 'All'} ({tools.length})
          </button>
          {CATEGORIES.map(cat => {
            const count = cat.id === 'hot' ? hotTools.length : tools.filter(t => t.category === cat.id).length;
            const isSel = selectedCategory === cat.id;
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2 py-1 rounded-md whitespace-nowrap transition-colors cursor-pointer font-medium tabular-nums ${
                  isSel
                    ? 'sidebar-filter-active bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06]'
                }`}
              >
                {isVi 
                  ? (cat.shortNameVi || cat.nameVi) 
                  : (cat.shortNameEn || cat.nameEn)
                } ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Tool Categories */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-800">
        {CATEGORIES.map(cat => {
          // If a category filter is active and this isn't it, hide
          if (selectedCategory !== 'all' && selectedCategory !== cat.id) {
            return null;
          }

          const catTools = cat.id === 'hot'
            ? hotTools.filter(tool => {
                if (!searchQuery.trim()) return true;
                const q = searchQuery.toLowerCase().trim();
                const name = (t.toolNames[tool.id] || tool.name).toLowerCase();
                const short = (t.toolShortNames[tool.id] || tool.shortName || '').toLowerCase();
                const id = tool.id.toLowerCase();
                return name.includes(q) || short.includes(q) || id.includes(q);
              })
            : filteredTools.filter(t => t.category === cat.id);

          if (catTools.length === 0) return null;

          const isCollapsed = searchQuery.trim()
            ? false
            : (cat.id === 'hot' ? (collapsedCategories['hot'] ?? false) : (collapsedCategories[cat.id] ?? true));

          return (
            <div key={cat.id} className="space-y-1">
              {/* Category Group Header */}
              <button
                type="button"
                onClick={() => toggleCategory(cat.id)}
                className="w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-left transition-colors cursor-pointer group hover:bg-slate-100 dark:hover:bg-slate-800/50"
              >
                <div className="flex items-center gap-2">
                  <span className={`text-[12px] font-semibold tracking-wide ${cat.color} flex items-center gap-1.5`}>
                    <span>{isVi ? cat.nameVi : cat.nameEn}</span>
                  </span>
                </div>
                <div className="flex items-center">
                  {isCollapsed ? (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200" />
                  )}
                </div>
              </button>

              {/* Tool Buttons in this Category */}
              {!isCollapsed && (
                <div className="space-y-0.5 pt-0.5">
                  {catTools.map(renderToolButton)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>

    {/* Quick Search Command Palette Modal (matching Image 2) */}
    {isSearchModalOpen && (
      <div 
        id="search-modal-backdrop"
        onClick={() => setIsSearchModalOpen(false)}
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 px-4 transition-all"
      >
        <div 
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setModalSelectedIndex(prev => (prev + 1) % Math.max(1, modalFilteredTools.length));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setModalSelectedIndex(prev => (prev - 1 + modalFilteredTools.length) % Math.max(1, modalFilteredTools.length));
            } else if (e.key === 'Enter') {
              e.preventDefault();
              const selectedTool = modalFilteredTools[modalSelectedIndex];
              if (selectedTool) {
                onSelectTool(selectedTool.id);
                setIsSearchModalOpen(false);
                setSearchModalQuery('');
              }
            }
          }}
          className="w-full max-w-xl border rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
          style={{
            backgroundColor: 'var(--app-surface, #1b1d33)',
            borderColor: 'var(--app-border, #272a47)'
          }}
        >
          {/* Modal Search Header Input */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
            <Search className="w-5 h-5 text-blue-500 dark:text-blue-400 shrink-0" />
            <input
              id="search-input"
              type="text"
              autoFocus
              placeholder={t.searchPlaceholder || "Search tools..."}
              value={searchModalQuery}
              onChange={(e) => setSearchModalQuery(e.target.value)}
              className="flex-1 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none"
            />
            {searchModalQuery && (
              <button
                type="button"
                onClick={() => setSearchModalQuery('')}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label="Clear query"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsSearchModalOpen(false)}
              className="p-1 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer transition-colors"
              aria-label="Close search modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Modal Tool List */}
          <div className="max-h-80 overflow-y-auto p-2 divide-y divide-slate-100 dark:divide-slate-800/40">
            {modalFilteredTools.length === 0 ? (
              <div className="py-8 text-center text-slate-500 dark:text-slate-400 text-sm">
                {language === 'vi' ? `Không tìm thấy công cụ phù hợp với từ khóa "${searchModalQuery}"` : `No matching tools found for "${searchModalQuery}"`}
              </div>
            ) : (
              modalFilteredTools.map((tool, idx) => {
                const isCurrent = currentToolId === tool.id;
                const isHighlighted = modalSelectedIndex === idx;
                const localizedName = t.toolNames[tool.id] || tool.name;
                const localizedDesc = t.toolDescriptions[tool.id] || tool.description;

                return (
                  <button
                    key={tool.id}
                    id={`search-item-${tool.id}`}
                    onClick={() => {
                      onSelectTool(tool.id);
                      setIsSearchModalOpen(false);
                      setSearchModalQuery('');
                    }}
                    onMouseEnter={() => setModalSelectedIndex(idx)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-colors cursor-pointer ${
                      isCurrent 
                        ? 'bg-blue-50 dark:bg-blue-600/15 border border-blue-200 dark:border-blue-500/30' 
                        : isHighlighted
                        ? 'bg-slate-100 dark:bg-slate-800/70 border border-transparent'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 border border-transparent'
                    }`}
                  >
                    <div className="pr-3 min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900 dark:text-white text-sm truncate">
                          {localizedName}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                        {localizedDesc}
                      </p>
                    </div>
                    <span className="text-xs text-blue-500 dark:text-blue-400 font-medium pl-3 whitespace-nowrap">→</span>
                  </button>
                );
              })
            )}
          </div>
          
          {/* Modal Footer */}
          <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>Esc</span>
            <span className="tabular-nums">{modalFilteredTools.length} / {tools.length}</span>
          </div>
        </div>
      </div>
    )}
    </>
  );
};
