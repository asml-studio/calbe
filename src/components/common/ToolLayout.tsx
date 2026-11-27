import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Check,
  Share2,
  RotateCcw,
  ArrowRight
} from 'lucide-react';
import { ToolId, ToolMeta } from '../../types';
import { TOOLS_CONFIG } from '../../data/toolsData';
import { ExploreMoreSection } from './ExploreMoreSection';
import { SEOManager } from './SEOManager';
import { ShareModal } from './ShareModal';
import { useLanguage } from '../../context/LanguageContext';
import { getToolSEO } from '../../data/internationalSEO';
import { getSectionUi } from '../../data/internationalSections';

interface ToolLayoutProps {
  tool: ToolMeta;
  onSelectTool: (id: ToolId) => void;
  onResetTool?: () => void;
  onOpenGemini?: (toolKey?: ToolId) => void;
  children: React.ReactNode;
}

export const ToolLayout: React.FC<ToolLayoutProps> = ({
  tool,
  onSelectTool,
  onResetTool,
  onOpenGemini,
  children
}) => {
  const { language, t } = useLanguage();
  const toolSEO = getToolSEO(tool.id, language);
  const secUi = getSectionUi(language);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const getShareUrl = () => {
    if (typeof window === 'undefined') return 'https://web-calculator.com/';
    const search = window.location.search || '';
    const cleanPath = language === 'en'
      ? (tool.id === 'basic' ? '/' : `/${tool.id}`)
      : (tool.id === 'basic' ? `/${language}/` : `/${language}/${tool.id}`);
    return `${window.location.origin}${cleanPath}${search}`;
  };

  const handleOpenShareModal = () => {
    setIsShareModalOpen(true);
  };

  const handleResetWithToast = () => {
    if (onResetTool) {
      onResetTool();
      showToast(secUi.resetButton);
    }
  };

  const currentToolName = t.toolNames[tool.id] || tool.name;

  return (
    <div id={`tool-page-${tool.id}`} className="w-full max-w-5xl mx-auto space-y-5 sm:space-y-7">
      {/* Dynamic SEO Manager: Hreflang & JSON-LD */}
      <SEOManager tool={tool} lang={language} />

      {/* Mobile Top Bar (< sm) */}
      <div className="flex sm:hidden items-center justify-between gap-2 px-1 py-0.5">
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => onSelectTool('basic')}
            className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            {secUi.homeBreadcrumb}
          </button>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <span
            className="text-xs font-semibold truncate"
            style={{ color: 'var(--app-text-primary, #111827)' }}
          >
            {currentToolName}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onResetTool && (
            <button
              id={`mobile-reset-btn-${tool.id}`}
              type="button"
              onClick={handleResetWithToast}
              title={secUi.resetTooltip}
              className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer tool-reset-btn"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{secUi.resetButton}</span>
            </button>
          )}

          <button
            id={`mobile-copy-tool-link-${tool.id}`}
            type="button"
            onClick={handleOpenShareModal}
            title={secUi.shareButton}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer tool-share-btn"
          >
            {copiedLink ? (
              <>
                <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-600 dark:text-emerald-400">{secUi.shareCopied}</span>
              </>
            ) : (
              <>
                <Share2 className="w-3 h-3" />
                <span>{secUi.shareButton}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Top Bar (>= sm) */}
      <div className="hidden sm:flex items-center justify-between gap-4">
        <nav aria-label="Breadcrumb" className="flex items-center text-xs text-slate-500 dark:text-slate-400 space-x-1.5 overflow-x-auto whitespace-nowrap">
          <button
            type="button"
            onClick={() => onSelectTool('basic')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            {secUi.homeBreadcrumb}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span>{secUi.toolsBreadcrumb}</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span
            className="font-semibold"
            style={{ color: 'var(--app-text-primary, #111827)' }}
          >
            {currentToolName}
          </span>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {onResetTool && (
            <button
              id={`reset-btn-${tool.id}`}
              type="button"
              onClick={handleResetWithToast}
              title={secUi.resetTooltip}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer tool-reset-btn whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{secUi.resetButton}</span>
            </button>
          )}

          <button
            id={`copy-tool-link-${tool.id}`}
            type="button"
            onClick={handleOpenShareModal}
            title={secUi.shareButton}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer tool-share-btn whitespace-nowrap"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-600 dark:text-emerald-400">{secUi.shareCopied}</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>{secUi.shareButton}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Primary Focal Surface: Main Calculator Card */}
      <section
        id={`calculator-card-${tool.id}`}
        className="tool-themed-card rounded-2xl shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden border transition-colors duration-150"
        style={{
          backgroundColor: 'var(--app-surface, #ffffff)',
          borderColor: 'var(--app-border, #e5e7eb)',
        }}
      >
        {children}
      </section>

      {/* Editorial Overview (Unboxed directly on canvas) */}
      <div className="tool-seo-desc-card pt-3 space-y-1.5">
        <h1
          className="text-lg sm:text-xl font-bold tracking-tight leading-snug text-balance"
          style={{ color: 'var(--app-text-primary, #111827)' }}
        >
          {toolSEO?.title || tool.seoH1}
        </h1>
        {(toolSEO?.description || tool.description) && (
          <p
            className="text-sm leading-relaxed max-w-3xl"
            style={{ color: 'var(--app-text-secondary, #374151)' }}
          >
            {toolSEO?.description || tool.description}
          </p>
        )}
      </div>

      {/* Usage Guide & Formula — Clean Unboxed 2-Column Editorial Split */}
      <section
        id="seo-formula-usage"
        className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-7 border-t border-slate-200 dark:border-[#232833]"
      >
        {/* Usage Guide */}
        <div className="space-y-3.5">
          <h2
            className="text-base font-bold tracking-tight"
            style={{ color: 'var(--app-text-primary, #111827)' }}
          >
            {secUi.guideTitle(currentToolName)}
          </h2>
          <ol
            className="space-y-2.5 text-sm"
            style={{ color: 'var(--app-text-secondary, #374151)' }}
          >
            {tool.usageSteps.map((step, idx) => (
              <li key={idx} className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Formula & Principles */}
        <div className="space-y-3.5">
          <h2
            className="text-base font-bold tracking-tight"
            style={{ color: 'var(--app-text-primary, #111827)' }}
          >
            {secUi.formulaTitle}
          </h2>
          <p
            className="text-sm leading-relaxed"
            style={{ color: 'var(--app-text-secondary, #374151)' }}
          >
            {tool.formulaDescription}
          </p>
          {tool.formulaEquation && (
            <div
              className="px-4 py-3 rounded-xl font-mono text-[13px] tracking-wide overflow-x-auto font-medium border text-slate-800 dark:text-slate-200"
              style={{
                backgroundColor: 'var(--app-surface, #ffffff)',
                borderColor: 'var(--app-border, #e5e7eb)',
              }}
            >
              {tool.formulaEquation}
            </div>
          )}
        </div>
      </section>

      {/* Explore More Section (Unboxed open grid) */}
      <ExploreMoreSection
        onOpenGeminiDrawer={(key) => {
          if (onOpenGemini) {
            onOpenGemini(key);
          }
        }}
      />

      {/* FAQ Accordion — Editorial Hairline List (No nested boxes) */}
      <section
        id="faq-section"
        className="pt-7 border-t border-slate-200 dark:border-[#232833] space-y-4"
      >
        <h2
          className="text-base sm:text-lg font-bold tracking-tight"
          style={{ color: 'var(--app-text-primary, #111827)' }}
        >
          {secUi.faqTitle}
        </h2>

        <div className="divide-y divide-slate-200 dark:divide-[#232833] border-t border-b border-slate-200 dark:border-[#232833]">
          {tool.faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={index}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between py-4 text-left text-sm font-semibold transition-colors cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                  style={{ color: 'var(--app-text-primary, #111827)' }}
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-slate-900 dark:text-white' : 'text-slate-400'
                  }`} />
                </button>
                {isOpen && (
                  <div
                    className="pb-4 text-sm leading-relaxed max-w-3xl"
                    style={{ color: 'var(--app-text-secondary, #374151)' }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Tools — Clean Compact Links */}
      <section
        id="internal-links-section"
        className="pt-7 border-t border-slate-200 dark:border-[#232833] space-y-3.5"
      >
        <h2
          className="text-sm font-bold tracking-tight"
          style={{ color: 'var(--app-text-primary, #111827)' }}
        >
          {secUi.relatedTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {tool.relatedToolIds.map((relId) => {
            const relTool = TOOLS_CONFIG[relId];
            if (!relTool) return null;
            const relName = t.toolNames[relId] || relTool.name;
            return (
              <button
                type="button"
                key={relId}
                id={`related-tool-${relId}`}
                onClick={() => {
                  onSelectTool(relId);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-colors group cursor-pointer hover:border-slate-300 dark:hover:border-slate-600"
                style={{
                  backgroundColor: 'var(--app-surface, #ffffff)',
                  borderColor: 'var(--app-border, #e5e7eb)',
                }}
              >
                <span
                  className="text-sm font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate pr-2"
                  style={{ color: 'var(--app-text-primary, #111827)' }}
                >
                  {relName}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom spacer for mobile bar */}
      <div className="h-16 md:hidden" />

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        title={currentToolName}
        description={toolSEO?.description || tool.description}
        url={getShareUrl()}
        language={language}
        onCopied={() => {
          setCopiedLink(true);
          showToast(t.copiedToast || secUi.shareCopied);
          setTimeout(() => setCopiedLink(false), 2000);
        }}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium shadow-md animate-in fade-in slide-in-from-bottom-2 duration-150">
          <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
