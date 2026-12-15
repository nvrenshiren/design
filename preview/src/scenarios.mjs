import { Newspaper, PanelsTopLeft, UserRoundCog, CalendarCheck, Globe, ChartColumn, ShoppingBag, Sparkles } from 'lucide-react';

// Keep the guide, shortcuts and global search on the same vocabulary and URLs.
export const scenarios = [
  {
    id: 'media', title: '内容发现', icon: Newspaper, keywords: '资讯 媒体 社区 阅读 收藏 播客',
    layout: '突出一篇主内容。列表保留标题、来源和时长，窄屏先展示封面与阅读入口。',
    controls: '用分段控件切换少量分类。收藏紧邻标题，选中后同时改变图标和操作名称。',
    recovery: '无结果时保留筛选条件并提供重置。封面加载失败时，标题仍可进入详情。',
    example: 'content',
  },
  {
    id: 'content', title: '内容管理', icon: PanelsTopLeft, keywords: '后台 管理工具 运营 表格 批量 审批 工作台',
    layout: '主操作放在列表上方。保留筛选区，按名称、负责人、状态和操作排列信息。',
    controls: '用表格比较多行，抽屉查看单条详情。批量操作显示已选数量及影响范围。',
    recovery: '区分尚无内容与筛选无结果，分别提供新建和重置入口。窄屏让表格局部滚动。',
    example: 'data',
  },
  {
    id: 'data', title: '数据分析', icon: ChartColumn, keywords: '图表 看板 报表 可视化 仪表盘 统计 数据大屏',
    layout: '先说明指标、单位和时间范围，再呈现趋势。多组比较使用相同刻度，数值按位对齐。',
    controls: '用分段控件切换统计口径。概览图配可读取的明细，避免只在悬停时显示关键值。',
    recovery: '明确区分零值和缺失值。数据不完整时标出缺失范围，暂停展示可能误导的合计。',
    example: 'data',
  },
  {
    id: 'settings', title: '资料与偏好', icon: UserRoundCog, keywords: '账户 账号 个人中心 表单 设置 通知 权限',
    layout: '按资料、可见性与通知分组。把哪些人可以看到信息写在字段附近，窄屏改为单列。',
    controls: '多选偏好用复选框，独立即时设置用开关。表单统一提交时标明尚未保存的修改。',
    recovery: '校验失败时定位到首个问题并保留输入。提交中避免重复操作，完成后原位确认。',
    example: 'input',
  },
  {
    id: 'mobile', title: '移动服务', icon: CalendarCheck, keywords: '移动端 H5 App 小程序 预约 生活服务 搜索',
    layout: '围绕预约安排服务信息、可选时间与确认操作。将查询和取消放进「我的预约」。',
    controls: '选择时段用单选，主要触控目标至少 44 × 44 CSS px。小程序导航预留胶囊与安全区。',
    recovery: '无匹配服务时支持清空搜索。名额失效时保留联系人，提示重新选择时段。',
    example: 'navigation',
  },
  {
    id: 'checkout', title: '订单确认', icon: ShoppingBag, keywords: '电商 交易 购物 会员 结算 支付 订阅',
    layout: '依次列出商品、数量、费用明细和应付总额。窄屏保持金额与提交按钮相邻。',
    controls: '步进器限制可选数量，价格随数量实时更新。提交前明确服务期限和是否自动续费。',
    recovery: '库存变化时保留选择并说明差异。提交状态未知时先查询订单，避免重复扣款。',
    example: 'actions',
  },
  {
    id: 'assistant', title: '智能助手', icon: Sparkles, keywords: 'AI 大模型 对话 生成式 摘要 智能体',
    layout: '把原文和生成结果放在同一任务中。保留人工编辑入口，采用前允许核对内容。',
    controls: '生成中提供可读状态和停止按钮。即时结果用行内反馈，长任务提供后台查看入口。',
    recovery: '中断后保留输入并允许重试。减少动效时仍显示进度文字，结果需用户确认后应用。',
    example: 'feedback',
  },
  {
    id: 'commercial', title: '商业展示', icon: Globe, keywords: '官网 营销 品牌 产品介绍 落地页 企业站',
    layout: '首屏说明产品解决的问题，再用真实界面或案例解释做法。每屏保留一个主行动。',
    controls: '页内导航定位内容，预约入口打开短表单。逐科产品使用统一标识，客户项目沿用客户品牌。',
    recovery: '弱网下先呈现正文和行动入口。表单失败时保留填写内容，成功后说明跟进方式。',
    example: 'actions',
  },
];
