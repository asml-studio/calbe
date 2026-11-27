import { ToolId } from '../types';

export interface ToolColorTheme {
  iconColor: string;      // Tailwind text color for icon
  badgeClass: string;     // Tailwind classes for the icon container badge (light + dark)
  activeClass: string;    // Badge classes when the item itself is active
  hoverClass: string;     // Hover border effect
}

const NEUTRAL_TOOL_THEME: ToolColorTheme = {
  iconColor: 'text-slate-500 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200',
  badgeClass: 'bg-slate-100 text-slate-600 border border-slate-200/80 dark:bg-white/[0.04] dark:text-slate-300 dark:border-white/[0.08]',
  activeClass: 'bg-blue-600 text-white',
  hoverClass: 'group-hover:border-slate-300 dark:group-hover:border-slate-600'
};

const LOVE_TOOL_THEME: ToolColorTheme = {
  iconColor: 'text-rose-500 dark:text-rose-400',
  badgeClass: 'bg-rose-50 text-rose-600 border border-rose-200/80 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-800/40',
  activeClass: 'bg-rose-600 text-white',
  hoverClass: 'group-hover:border-rose-300 dark:group-hover:border-rose-700'
};

export const TOOL_COLOR_MAP: Partial<Record<ToolId, ToolColorTheme>> = {
  love: LOVE_TOOL_THEME
};

export const getToolColorTheme = (id: ToolId): ToolColorTheme => {
  return TOOL_COLOR_MAP[id] || NEUTRAL_TOOL_THEME;
};
