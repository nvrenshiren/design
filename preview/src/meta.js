import { Fingerprint, Compass, SwatchBook, Type, PanelsTopLeft, Boxes, Layers, LayoutDashboard, Activity, CodeXml } from 'lucide-react';
export const NAV = [
  { id: 'overview', label: '概览', description: '品牌核心、产品类型与设计原则', icon: Compass, group: '指南' },
  { id: 'identity', label: '品牌识别', description: '逐科标志、Logo 标准色、图形与跨端适配', icon: Fingerprint, group: '指南' },
  { id: 'patterns', label: '场景指南', description: '应用场景、组件选择与交互示例', icon: LayoutDashboard, group: '指南' },
  { id: 'colors', label: '色彩与主题', description: '品牌、语义色与浅深主题', icon: SwatchBook, group: '设计基础' },
  { id: 'typography', label: '字体与排版', description: '文字层级、阅读与数字', icon: Type, group: '设计基础' },
  { id: 'layout', label: '布局与层级', description: '间距、密度、形状与表面', icon: PanelsTopLeft, group: '设计基础' },
  { id: 'components', label: 'Ant Design 组件', description: '操作、输入、导航、反馈与数据', icon: Boxes, group: '组件体系' },
  { id: 'shadcn', label: 'shadcn/ui', description: '品牌主题、组件、Transitions 动效与产品组合', icon: Layers, group: '组件体系' },
  { id: 'motion', label: '交互动效', description: '反馈、过渡与品牌实验', icon: Activity, group: '组件体系' },
  { id: 'integration', label: '工程接入', description: '主题配置、token 与分发资源', icon: CodeXml, group: '开发资源' },
];
const aliases = { global: 'overview', brand: 'colors', scales: 'colors', semantic: 'colors', spacing: 'layout', radius: 'layout', easing: 'motion', transitions: 'motion', 'transitions-pro': 'motion', beam: 'motion', orbs: 'motion', dark: 'colors', platforms: 'integration' };
export function readRoute() {
  const [raw, query = ''] = location.hash.replace(/^#\/?/, '').split('?');
  const route = aliases[raw] || raw;
  return { id: NAV.some(item => item.id === route) ? route : 'overview', params: new URLSearchParams(query) };
}
