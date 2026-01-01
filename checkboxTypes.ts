// 复选框类型配置
// Checkbox Type Configuration

// 导入所有复选框图标
import CheckboxSvg from '../icons/checkbox.svg?component';
import CheckboxActiveSvg from '../icons/checkbox-active.svg?component';
import CheckboxQuestionSvg from '../icons/checkbox-question.svg?component';
import CheckboxQuestionActiveSvg from '../icons/checkbox-question-active.svg?component';
import CheckboxImportantSvg from '../icons/checkbox-important.svg?component';
import CheckboxImportantActiveSvg from '../icons/checkbox-important-active.svg?component';
import CheckboxIdeaSvg from '../icons/checkbox-idea.svg?component';
import CheckboxIdeaActiveSvg from '../icons/checkbox-idea-active.svg?component';
import CheckboxStarSvg from '../icons/checkbox-star.svg?component';
import CheckboxStarActiveSvg from '../icons/checkbox-star-active.svg?component';
import CheckboxInfoSvg from '../icons/checkbox-info.svg?component';
import CheckboxInfoActiveSvg from '../icons/checkbox-info-active.svg?component';
import CheckboxQuoteSvg from '../icons/checkbox-quote.svg?component';
import CheckboxQuoteActiveSvg from '../icons/checkbox-quote-active.svg?component';
import CheckboxBookSvg from '../icons/checkbox-book.svg?component';
import CheckboxBookActiveSvg from '../icons/checkbox-book-active.svg?component';
import CheckboxFailSuccessSvg from '../icons/checkbox-fail-success.svg?component';
import CheckboxFailSuccessActiveSvg from '../icons/checkbox-fail-success-active.svg?component';
import CheckboxKeySvg from '../icons/checkbox-key.svg?component';
import CheckboxKeyActiveSvg from '../icons/checkbox-key-active.svg?component';
import CheckboxWinSvg from '../icons/checkbox-win.svg?component';
import CheckboxWinActiveSvg from '../icons/checkbox-win-active.svg?component';
import CheckboxSchedulingSvg from '../icons/checkbox-scheduling.svg?component';
import CheckboxSchedulingActiveSvg from '../icons/checkbox-scheduling-active.svg?component';
import CheckboxOndateSvg from '../icons/checkbox-ondate.svg?component';
import CheckboxOndateActiveSvg from '../icons/checkbox-ondate-active.svg?component';
import CheckboxProsSvg from '../icons/checkbox-pros.svg?component';
import CheckboxProsActiveSvg from '../icons/checkbox-pros-active.svg?component';
import CheckboxConsSvg from '../icons/checkbox-cons.svg?component';
import CheckboxConsActiveSvg from '../icons/checkbox-cons-active.svg?component';
import CheckboxLocationSvg from '../icons/checkbox-location.svg?component';
import CheckboxLocationActiveSvg from '../icons/checkbox-location-active.svg?component';
import CheckboxSavingsSvg from '../icons/checkbox-savings.svg?component';
import CheckboxSavingsActiveSvg from '../icons/checkbox-savings-active.svg?component';

export interface CheckboxTypeConfig {
  // 复选框符号
  symbol: string;
  // 未选中状态图标
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  // 选中状态图标
  iconActive: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  // 类型标签（显示名称）
  label: string;
  // 描述
  description: string;
  // 是否为待办事项类型（可完成）
  isTask: boolean;
  // 颜色主题
  color?: string;
}

export const CHECKBOX_TYPES: Record<string, CheckboxTypeConfig> = {
  // 默认待办事项
  task: {
    symbol: '[ ]',
    icon: CheckboxSvg,
    iconActive: CheckboxActiveSvg,
    label: '待办事项',
    description: '记录需要完成的任务',
    isTask: true,
  },
  // 问题类型
  question: {
    symbol: '[?]',
    icon: CheckboxQuestionSvg,
    iconActive: CheckboxQuestionActiveSvg,
    label: '未解答问题',
    description: '记录需要解答的问题',
    isTask: true,
    color: '#f59e0b',
  },
  // 重要事项
  important: {
    symbol: '[!]',
    icon: CheckboxImportantSvg,
    iconActive: CheckboxImportantActiveSvg,
    label: '重要事项',
    description: '记录本周或本月必须完成的重要事项（一次性、非日常）',
    isTask: true,
    color: '#ef4444',
  },
  // 想法/灵感
  idea: {
    symbol: '[I]',
    icon: CheckboxIdeaSvg,
    iconActive: CheckboxIdeaActiveSvg,
    label: '想法灵感',
    description: '记录内源信息和个人想法',
    isTask: false,
    color: '#8b5cf6',
  },
  // 小技巧
  star: {
    symbol: '[*]',
    icon: CheckboxStarSvg,
    iconActive: CheckboxStarActiveSvg,
    label: '小技巧',
    description: '记录日常发现或外部学到的技巧',
    isTask: false,
    color: '#eab308',
  },
  // 信息
  info: {
    symbol: '[i]',
    icon: CheckboxInfoSvg,
    iconActive: CheckboxInfoActiveSvg,
    label: '外部信息',
    description: '记录外部信息（书籍、推荐、媒体等），类似信息入口',
    isTask: false,
    color: '#3b82f6',
  },
  // 引用
  quote: {
    symbol: '["]',
    icon: CheckboxQuoteSvg,
    iconActive: CheckboxQuoteActiveSvg,
    label: '引用摘录',
    description: '记录外部内容的摘录总结',
    isTask: false,
    color: '#06b6d4',
  },
  // 读书标签
  book: {
    symbol: '[b]',
    icon: CheckboxBookSvg,
    iconActive: CheckboxBookActiveSvg,
    label: '读书标注',
    description: '标注书籍脉络或回看内容',
    isTask: false,
    color: '#10b981',
  },
  // 痛点/灵感
  failSuccess: {
    symbol: '[f]',
    icon: CheckboxFailSuccessSvg,
    iconActive: CheckboxFailSuccessActiveSvg,
    label: '痛点灵感',
    description: '记录痛点和灵感',
    isTask: false,
    color: '#ec4899',
  },
  // 大成功
  win: {
    symbol: '[u]',
    icon: CheckboxWinSvg,
    iconActive: CheckboxWinActiveSvg,
    label: '大成功',
    description: '记录重大成功事项',
    isTask: false,
    color: '#22c55e',
  },
  // 大失败
  key: {
    symbol: '[d]',
    icon: CheckboxKeySvg,
    iconActive: CheckboxKeyActiveSvg,
    label: '大失败',
    description: '记录重大失败事项',
    isTask: false,
    color: '#ef4444',
  },
  // Key
  winSuccess: {
    symbol: '[k]',
    icon: CheckboxKeySvg,
    iconActive: CheckboxKeyActiveSvg,
    label: '关键要点',
    description: '记录关键要点',
    isTask: false,
    color: '#6366f1',
  },
  // Win
  winWin: {
    symbol: '[w]',
    icon: CheckboxWinSvg,
    iconActive: CheckboxWinActiveSvg,
    label: '胜利成果',
    description: '记录胜利成果',
    isTask: false,
    color: '#84cc16',
  },
  // 计划
  scheduling: {
    symbol: '[<]',
    icon: CheckboxSchedulingSvg,
    iconActive: CheckboxSchedulingActiveSvg,
    label: '计划安排',
    description: '计划安排相关',
    isTask: true,
    color: '#14b8a6',
  },
  // 约定日期
  ondate: {
    symbol: '[>]',
    icon: CheckboxOndateSvg,
    iconActive: CheckboxOndateActiveSvg,
    label: '约定日期',
    description: '有约定日期的事项',
    isTask: true,
    color: '#8b5cf6',
  },
  // 优点
  pros: {
    symbol: '[p]',
    icon: CheckboxProsSvg,
    iconActive: CheckboxProsActiveSvg,
    label: '优点列表',
    description: '记录优点和正面因素',
    isTask: false,
    color: '#22c55e',
  },
  // 缺点
  cons: {
    symbol: '[c]',
    icon: CheckboxConsSvg,
    iconActive: CheckboxConsActiveSvg,
    label: '缺点列表',
    description: '记录缺点和负面因素',
    isTask: false,
    color: '#ef4444',
  },
  // 地点
  location: {
    symbol: '[l]',
    icon: CheckboxLocationSvg,
    iconActive: CheckboxLocationActiveSvg,
    label: '地点记录',
    description: '记录地点相关信息',
    isTask: false,
    color: '#f97316',
  },
  // 储蓄/节省
  savings: {
    symbol: '[S]',
    icon: CheckboxSavingsSvg,
    iconActive: CheckboxSavingsActiveSvg,
    label: '储蓄节省',
    description: '记录储蓄或节省相关事项',
    isTask: false,
    color: '#0ea5e9',
  },
};

// 根据符号获取类型配置
export function getCheckboxTypeBySymbol(symbol: string): CheckboxTypeConfig | undefined {
  return Object.values(CHECKBOX_TYPES).find((type) => type.symbol === symbol);
}

// 根据符号获取类型键名
export function getCheckboxTypeKey(symbol: string): string | undefined {
  return Object.keys(CHECKBOX_TYPES).find((key) => CHECKBOX_TYPES[key].symbol === symbol);
}

// 获取所有类型列表（用于类型选择器）
export function getCheckboxTypeList(): { key: string; config: CheckboxTypeConfig }[] {
  return Object.entries(CHECKBOX_TYPES).map(([key, config]) => ({ key, config }));
}
