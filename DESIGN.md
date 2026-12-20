---
name: "whzhuke 逐科设计系统"
description: "以成熟 Web 组件基础映射共享 whzhuke 品牌，为管理后台、C 端产品、商业页面与服务体验提供可复用的设计规范。"
colors:
  primary: "#007957"
  primary-hover: "#158561"
  primary-active: "#00523d"
  primary-bg: "#E2F6EE"
  primary-border: "#4c9e7f"
  text: "#13232B"
  text-secondary: "#546570"
  text-tertiary: "rgba(0,0,0,0.54)"
  placeholder: "rgba(0,0,0,0.54)"
  layout: "#F6F8FA"
  container: "#FFFFFF"
  elevated: "#FFFFFF"
  border: "#CDD6DC"
  divider: "#E2E8EC"
  success-text: "#378211"
  warning-text: "#98690c"
  error-text: "#ca3d3f"
  info-text: "#1369e2"
  dark-primary: "#4fbc95"
  dark-text: "#EDF5F7"
  dark-layout: "#091114"
  dark-container: "#101B20"
  dark-elevated: "#19282E"
  logo-green: "#42A136"
  logo-lime: "#B1C640"
  logo-cyan: "#17A4BD"
  product-cyan-ink: "#006D7A"
  product-cyan-wash: "#E6F7F8"
  product-lime-ink: "#5D7418"
  product-lime-wash: "#F2F7D9"
  shadcn-background: "#FFFFFF"
  shadcn-foreground: "#13232B"
  shadcn-primary: "#007957"
  shadcn-primary-foreground: "#fff"
  shadcn-border: "#E2E8EC"
  shadcn-ring: "#007957"
  shadcn-dark-primary: "#4fbc95"
  shadcn-dark-primary-foreground: "#101B20"
  shadcn-primary-hover: "#158561"
  shadcn-primary-active: "#00523d"
  shadcn-accent: "#E2F6EE"
  shadcn-accent-foreground: "#007957"
  shadcn-link: "#007957"
  shadcn-link-hover: "#2a8062"
  shadcn-link-active: "#00523d"
  shadcn-destructive: "#ca3d3f"
  shadcn-destructive-solid: "#d54042"
  shadcn-destructive-foreground: "#fff"
typography:
  heading1: {"fontFamily": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,\n'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',\n'Noto Color Emoji'", "fontSize": "38px", "fontWeight": 600, "lineHeight": 1.2105263157894737}
  heading3: {"fontFamily": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,\n'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',\n'Noto Color Emoji'", "fontSize": "24px", "fontWeight": 600, "lineHeight": 1.3333333333333333}
  body: {"fontFamily": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,\n'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',\n'Noto Color Emoji'", "fontSize": "14px", "fontWeight": 400, "lineHeight": 1.5714285714285714}
  label: {"fontFamily": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,\n'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',\n'Noto Color Emoji'", "fontSize": "12px", "fontWeight": 400, "lineHeight": 1.6666666666666667}
  code: {"fontFamily": "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace", "fontSize": "12px", "fontWeight": 400}
  shadcn-body: {"fontFamily": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'", "fontSize": "16px", "fontWeight": 400, "lineHeight": 1.5}
  shadcn-control: {"fontFamily": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'", "fontSize": "14px", "fontWeight": 500, "lineHeight": 1.4285714285714286}
rounded: {"sm": "4px", "default": "6px", "lg": "8px", "shadcn-base": "10px", "shadcn-control": "8px", "shadcn-card": "14px"}
spacing: {"paddingXXS": "4px", "paddingXS": "8px", "paddingSM": "12px", "padding": "16px", "paddingLG": "24px", "paddingXL": "32px", "marginXXL": "48px"}
components:
  button-primary: {"backgroundColor": "{colors.primary}", "textColor": "{colors.container}", "typography": "{typography.body}", "fontWeight": 500, "rounded": "{rounded.default}", "padding": "0 15px", "height": "32px"}
  button-primary-hover: {"backgroundColor": "{colors.primary-hover}"}
  button-primary-active: {"backgroundColor": "{colors.primary-active}"}
  button-primary-dark: {"backgroundColor": "{colors.dark-primary}", "textColor": "{colors.dark-container}", "rounded": "{rounded.default}", "height": "32px"}
  button-default: {"backgroundColor": "{colors.container}", "textColor": "{colors.text}", "typography": "{typography.body}", "fontWeight": 500, "rounded": "{rounded.default}", "padding": "0 15px", "height": "32px"}
  input-default: {"backgroundColor": "{colors.container}", "textColor": "{colors.text}", "typography": "{typography.body}", "rounded": "{rounded.default}", "padding": "4px 11px", "height": "32px"}
  tag-default: {"backgroundColor": "{colors.layout}", "textColor": "{colors.text}", "typography": "{typography.label}", "rounded": "{rounded.sm}", "padding": "0 7px"}
  surface-panel: {"backgroundColor": "{colors.container}", "textColor": "{colors.text}", "rounded": "{rounded.lg}", "padding": "{spacing.paddingLG}"}
  navigation-current: {"backgroundColor": "{colors.primary-bg}", "textColor": "{colors.primary}", "typography": "{typography.body}", "rounded": "{rounded.default}", "padding": "10px 15px"}
  shadcn-button-primary: {"backgroundColor": "{colors.shadcn-primary}", "textColor": "{colors.shadcn-primary-foreground}", "typography": "{typography.shadcn-control}", "rounded": "{rounded.shadcn-control}", "padding": "8px 16px", "height": "36px"}
  shadcn-button-primary-hover: {"backgroundColor": "{colors.shadcn-primary-hover}"}
  shadcn-button-primary-active: {"backgroundColor": "{colors.shadcn-primary-active}"}
  shadcn-button-outline: {"backgroundColor": "{colors.shadcn-background}", "textColor": "{colors.shadcn-foreground}", "typography": "{typography.shadcn-control}", "rounded": "{rounded.shadcn-control}", "padding": "8px 16px", "height": "36px"}
  shadcn-input: {"textColor": "{colors.shadcn-foreground}", "typography": "{typography.shadcn-body}", "rounded": "{rounded.shadcn-control}", "padding": "4px 12px", "height": "36px"}
  shadcn-card: {"backgroundColor": "{colors.shadcn-background}", "textColor": "{colors.shadcn-foreground}", "rounded": "{rounded.shadcn-card}", "padding": "24px"}
---

# Design System: whzhuke 逐科

## Overview

**Creative North Star:「以信号连接复杂体验」**

逐科的视觉气质是「精确连接」：用鲜明的品牌识别、清楚的内容秩序和有目的的科技细节，把复杂信息整理成容易理解的体验。高级感来自比例、留白、文字细节与可信内容；科技感来自可读的数据关系、信号路径和真实状态；辨识度来自逐科自己的构图与图形语汇。不能只靠绿色主色、泛化光晕或常见 SaaS 卡片来代表品牌。

### 逐科视觉语言

以下规则用于建立品牌表达，不取代组件库的可用性与交互约定。Ant Design 和 shadcn/ui 的基础比例保持各自原样；品牌主要体现在页面构图、标题节奏、图像和数据表达、选中反馈及局部图形中。

| 维度 | 逐科表达 | 避免 |
| --- | --- | --- |
| 品牌识别 | 保留 Logo 原形与三色；用一条清晰的主操作绿贯穿功能界面，青色或柠檬色只在一个内容主题中承担辅助角色 | 每块同时出现三种 Logo 色；把品牌色平均铺满卡片、状态和按钮 |
| 科技语汇 | 从 Logo 的折线关系发展出信号路径、节点、频率刻度和精确标注；只有在解释连接、变化或数据关系时才出现 | 泛化电路板、装饰性网格、无含义的 LIVE 标签和虚构数据指标 |
| 高级质感 | 先建立清晰主次和留白，再用克制边界、准确裁切、细腻对齐和局部暗色材质完善层次 | 用全页光晕、厚重阴影、玻璃卡片或大量渐变制造“高级感” |
| 字体与排版 | 产品控件沿用正式字体与组件比例；标题通过字重、行长、断句和留白形成识别。品牌展示页可以采用项目提供且授权明确的展示字体 | 仅靠标题渐变、超大字、全大写英文标签或过度字距营造科技感 |
| 构图 | 以任务和内容决定分栏；重点内容可以偏置、跨栏或获得更大的媒体区域，辅助信息回到稳定网格 | 把每种内容都放进相同大小的圆角卡片，或让背景纹理贯穿并干扰所有页面 |

#### 品牌图形的使用

- Logo 三色用于品牌识别，不组成每个页面都必须重复的彩色装饰。主操作始终读取语义主色；成功、警告、错误与信息保留各自的功能色。
- `cohesion-signal.svg` 用于内容主视觉、媒体状态或有含义的数据展示；`cohesion-field.svg` 用于一处重点区域、品牌介绍或空状态。它们不作为整站的常驻壁纸。
- 一个首屏只设一个品牌焦点：标题、媒体主视觉或数据图形选择其一为主，其余元素降低对比度。图形不压住正文和控件。
- 不为了显得科技而生成不存在的产品数据、连接状态或性能指标。演示内容应明确标记为示例，并与场景任务相关。

#### 三类产品的表达强度

- **管理后台与工具：**安静、精确、可扫描。品牌重点放在导航当前态、主操作、数据图形和状态反馈；减少大面积装饰和重复卡片。
- **C 端产品与服务：**让内容素材和关键旅程成为主角。每屏最多突出一种辅助色；封面、作者、时间、进度和下一步共同形成真实的阅读或服务节奏。
- **商业展示与客户项目：**明确定位和可信证据。允许更强的展示排版、暗色舞台和品牌图形；优先呈现真实成果、客户素材与行动入口。客户品牌项目保留客户自己的品牌资产。

场景示例采用能看出主次的页面构图：内容发现以一则主故事带出相关内容，精选卡片保留不等权的媒体面积；商业展示沿「价值主张 → 产品证据 → 行动入口」推进，产品示意优先展示具体任务如何连接，不用虚构百分比装饰界面。筛选内容时保留层级关系，单项结果自然铺开。

#### 视觉评审

新页面或重要改版在真实截图上逐项评 1–4 分；低于 3 分的项目需要修改后再交付。评审说明必须指出页面中的具体证据，不以“我觉得更好看”作为理由。

1. **逐科辨识：**隐藏 Logo 后，仍能从克制的绿/青/柠檬配色关系、信号图形或标题构图中识别至少两项逐科线索。
2. **层级与节奏：**一眼能找到页面目的和首要动作；主次由内容重要性决定，不靠所有元素同时加色、加粗、加框。
3. **精致完成度：**标题断行、边缘对齐、内容宽度、图片裁切、表面边界和控件状态在桌面与窄屏都经过检查。
4. **真实科技感：**科技细节解释真实内容或状态；移除装饰后信息仍完整，且没有伪造数据和无意义标签。
5. **克制与高级感：**每个高对比装饰都能说明用途；删除任一纹理、阴影或渐变后若不损失理解，应考虑删去。

评审顺序：先确认任务与真实内容，再看灰阶构图和信息层级，然后看字体与色彩，最后检查图形、表面和动效。至少查看桌面与窄屏真实截图，并覆盖主要状态；仅阅读 JSX、CSS 或 Token 不能作为视觉验收。

两套实现使用仓库锁定并验证的 Ant Design 6.6.8 与 Tailwind 4.3.3；Ant Design 使用 defaultAlgorithm、darkAlgorithm、compactAlgorithm，shadcn/ui 使用 new-york / neutral / Radix 源码组件。各自字体、圆角、控件高度和交互保留官方基础；品牌角色通过正式主题工厂统一派生，shadcn 的官方 Neutral 原值单独保留。系统字体是已确认的基础选择。

#### 2026-12-15 预览评审

本轮按上面的四分制自评。观察范围为 Chromium 的 1440px 明暗概览、320–390px 窄屏、768px 与 1024px 布局、1250px 隐藏标志的灰阶概览，以及品牌、色彩、场景和动效页面。

| 项目 | 分数 | 观察 |
| --- | --- | --- |
| 逐科辨识 | 3 | 去掉页头标志，仍能看到三道斜线与连续起伏的信号波形。跨产品识别效果尚需在具体项目确认。 |
| 层级与节奏 | 4 | 灰阶下实心场景入口、轮廓组件入口与下方的三项基础规范依然分明。 |
| 精致完成度 | 3 | 手机端波形移到操作下方，三个基础入口改为横排图文。尚未实测原生设备字体缩放。 |
| 真实科技感 | 3 | 封面波形只用于品牌识别。数据示例支持切换指标、展示单项数值并在缺失时停止汇总。 |
| 克制与高级感 | 4 | 只有封面大面积使用高对比图形，文档、表格和导航用低饱和表面与细边界组织。 |

**Key Characteristics:**

- 双体系可见：Ant Design 与 shadcn/ui 分别提供真实组件、预设与接入入口。
- 可追溯基础：两套体系共享品牌来源，运行时主题、CSS 与摘要可追溯到配置、工厂和官方源码。
- 多业务共用：后台、C 端与商业项目继承共同规则，按任务组合页面。
- 精确连接：用真实信号关系、内容节奏和明确层级表达品牌，不依赖泛化科技装饰。
- 高级而克制：通过比例、留白、素材质量与局部材质形成完成度，装饰服务内容。
- 可控反馈：状态同时使用文字与视觉反馈，动效可暂停。

## Scope, Brand, and Product Families

whzhuke 是逐科各类产品共同使用的英文标识；本设计系统为管理后台、C 端产品、内容体验、服务流程和商业页面提供共同的设计语言与实施参考。目标是让这些产品在识别、品质和交互原则上属于同一产品家族，同时允许它们围绕各自用户和任务形成不同的页面表达。

### 品牌核心与项目表达

逐科的英文标识固定为小写 `whzhuke`。现有 `COHESION` 仅保留在内部技术标识和兼容接口中，不作为公司英文名或用户可见品牌名；逐科自有产品的 Logo 图形及三色继续沿用正式品牌配置。

| 层级 | 跨项目约定 | 可按项目调整 |
| --- | --- | --- |
| 逐科自有产品 | whzhuke 名称与 Logo 资产、Logo 三色的使用边界、语义化主题、信息层级、交互状态、焦点与减少动效规则 | 页面布局、导航结构、信息密度、内容模块、图像与装饰强度、适合业务的组件组合 |
| 客户品牌商业项目 | 组件选型方法、语义映射方式、状态与可访问性原则、动效质量、响应式与跨端思路 | 客户的名称、Logo、品牌色、字体、文案语气和视觉素材；应映射到 whzhuke 的语义角色，不直接套用逐科品牌资产 |

whzhuke 的统一感来自稳定的品牌资产与使用规则，也来自克制一致的色彩关系、表面层级、排版节奏、细节反馈和动效质量。品牌氛围可以随主题和页面变化，但 Logo 三色不替代正文、链接或功能状态色；背景光效、网格及其他装饰只强化层次，不降低内容对比度或承担状态表达。商业客户明确要求使用 whzhuke 品牌时，再按项目约定应用品牌资产。

### 产品类型与组件选择

| 产品类型 | 优先目标 | 组件参考 | 组合重点 |
| --- | --- | --- | --- |
| 管理后台与内部工具 | 高效完成重复任务，快速比较与扫描信息 | 优先评估 Ant Design；既有产品栈或高度定制界面也可评估 shadcn/ui | 导航、表格、过滤、表单、批量操作、空/错/加载状态；按真实数据密度选择舒适或紧凑 |
| C 端产品与服务 | 让用户理解价值、顺利完成关键路径并获得信任 | shadcn/ui 适合定制组合；Ant Design 也可用于需要成熟企业组件行为的服务流程 | 首页与内容节奏、清晰的单一主路径、移动触控、反馈和支持入口 |
| 商业展示与客户项目 | 清楚传达定位、建立可信度并引导转化 | 按既有技术栈、定制程度、数据复杂度和团队维护能力选择一种基础 | 品牌叙事、证据内容、产品/服务说明、明确 CTA；客户品牌项目保留客户身份 |

两套基础都可以服务多种产品类型。项目应在接入时选择一种主要组件体系，并在一个产品内保持一致；只有明确的技术、体验或迁移理由才跨体系组合。不要把“后台用 Ant Design、C 端用 shadcn/ui”变成硬性边界，也不要把 whzhuke 误解为所有产品必须采用相同页面模板。

### 按任务评审产品

预览的「场景指南」按任务组织，产品可以组合多个场景。例如小程序预约可同时参考移动服务、资料与偏好、订单确认。每次评审先说明对象、任务与成功条件，再核对下表中的关键状态。原生与小程序另查 [跨端适配](platforms.md)。

| 场景 | 先解决的问题 | 重点验收 |
| --- | --- | --- |
| [内容发现](http://127.0.0.1:8766/#patterns?tab=media) | 哪一篇值得读 | 分类切换后保留收藏，阅读返回后可继续浏览 |
| [内容管理](http://127.0.0.1:8766/#patterns?tab=content) | 正在操作哪几条记录 | 选择范围可见，详情修改后列表同步，无结果能重置 |
| [数据分析](http://127.0.0.1:8766/#patterns?tab=data) | 指标和周期能否比较 | 每项有数值与单位，缺失值不计作零，汇总说明范围 |
| [资料与偏好](http://127.0.0.1:8766/#patterns?tab=settings) | 修改是否已经生效 | 区分未保存、提交中和已保存，错误定位到字段 |
| [移动服务](http://127.0.0.1:8766/#patterns?tab=mobile) | 预约后如何查询和取消 | 单手可点，时间与服务明确，结果保留查询入口 |
| [订单确认](http://127.0.0.1:8766/#patterns?tab=checkout) | 确认前能否核对费用 | 单价与数量联动，库存不足给出修正方式，提交避免重复 |
| [智能助手](http://127.0.0.1:8766/#patterns?tab=assistant) | 用户如何控制生成结果 | 可停止、重试与人工核对，保留原文，采用前不覆盖已有内容 |
| [商业展示](http://127.0.0.1:8766/#patterns?tab=commercial) | 用户凭什么相信产品价值 | 主张有证据，预约入口易找，失败时保留已填信息 |

表中列出接入产品的验收目标。演示覆盖主要路径与部分异常，数据均为本地示例，不连接订单、模型或预约服务。

### 新项目使用路径

1. 确认品牌归属：逐科自有产品应用 whzhuke 品牌；客户项目默认继承方法和组件质量规则，并映射客户自己的品牌。
2. 确认产品类型、主要用户、关键任务、设备范围与信息密度。
3. 选择主要组件基础，检查已有项目技术栈、组件需求和团队维护能力。
4. 将品牌映射到正式语义 Token；按任务组合页面、组件、反馈和装饰，不逐页创造新的品牌色或基础比例。
5. 对浅深主题、窄屏、键盘/触控、弹层、加载/错误/空状态、减少动效及目标平台做真实体验核对。

当前仓库提供 Web 规范、Ant Design 与 shadcn/ui 主题和交互参考；原生 APP、小程序组件与 Token 转换仍由接入项目实现。跨平台复用的是品牌语义、信息意图和交互结果，具体控件形态遵循目标平台。

头部仅摘录常用 token，不作为独立配置入口。未加前缀的既有键保持 Ant Design `light`／`comfortable` 语义，`dark-` 来自 `dark`；`shadcn-` 键摘录 whzhuke 浅深主题。Ant Design 源为 [theme/cohesion-theme.json](theme/cohesion-theme.json) 与 `theme/create-theme.mjs`；[tokens/tokens.json](tokens/tokens.json) 保存完整快照，由 `scripts/generate-antd-tokens.mjs` 维护（536 token × 4 模式）。shadcn 官方基础保存在 [theme/shadcn-preset.json](theme/shadcn-preset.json)，`theme/create-shadcn-theme.mjs` 将共享品牌角色映射为每模式 41 个语义／圆角变量；`scripts/generate-shadcn-tokens.mjs` 同时生成 [theme/shadcn-tokens.json](theme/shadcn-tokens.json) 快照与 CSS。shadcn CLI（4.22.0）与 `retrievedAt` 是 2026-10-19 源码快照的获取记录，不是运行依赖或最新版本承诺；配置与适配记录在预设和 `components.json`，配置 style 为 `new-york`，Tailwind 4 实际解析 registry 为 `new-york-v4`。调整后同步摘要。

## Source and validation boundaries

正式品牌规则见本页；Ant Design 与 shadcn 的实现入口和运行方式见 [README](README.md)；资源分发见 [distribution/README.md](distribution/README.md)。主题工厂、Token 生成器和 Tailwind 入口是配置事实源，编译文件与镜像不应手工编辑。

自有布局与状态样式使用 Tailwind，静态关键帧由正式插件生成，彩屑运行时通过结构化 CSSOM 创建。生成 CSS、第三方组件样式和 Token 快照是必要的运行资源，不属于手写样式源。实现边界见 [Tailwind 迁移记录](docs/tailwind-migration-2026-10-19.md)；Transitions 的动效参数与专门规则见 [核对记录](docs/transitions-fidelity-2026-10-19.md) 和 [Pro 动效说明](docs/pro-transitions-refinement-2026-10-19.md)。

验证报告按日期和范围解释结果。最新一次仓库一致性核对见[审计记录](docs/design-system-consistency-audit-2026-11-03.md)；历史构建数字不代表当前工作树状态，也不扩展为原生设备或完整辅助技术认证。

## Colors

### Primary

Ant Design 主绿色用于操作、链接、选中态与焦点。浅色使用 `primary` 及其状态，深色使用 `dark-primary` 及该模式派生状态。浅色种子为 `#007957`，深色种子为 `#59DAAC`；深色最终主色见头部 `dark-primary`。种子经过官方算法与可读性修正，不能当作组件最终值。

`colorPrimaryBg`／`Border` 负责选中背景和边界，`colorPrimaryText*` 负责主色文字，`colorLink*` 负责链接。成功、警告、错误、信息各自使用 `colorSuccess*`、`colorWarning*`、`colorError*`、`colorInfo*`，并配合图标和明确文案；头部仅摘录其文字色。

shadcn 的 `primary`／`primary-foreground` 读取共享品牌主按钮配对，hover／active 使用独立、不透明状态色；链接读取 `link` 三态，避免以主按钮透明度近似文字状态。`accent`／`accent-foreground`、`ring` 和侧栏对应角色读取同一品牌派生结果；`secondary`、`muted` 按模式读取品牌表面。`destructive` 用于可读的错误文字和边界，`destructive-solid`／`destructive-foreground` 及 hover／active 专供实体危险操作；两类配对分别维护。图表首色跟随品牌主色，其他图表角色来自共享官方色族。官方 Neutral 原值仅作为基础与对照，不作为当前品牌成品。

### Neutral

Ant Design 容器、画布、浮层分别读取 `colorBgContainer`、`colorBgLayout`、`colorBgElevated`；主要、辅助、次级文字读取 `colorText`、`colorTextSecondary`、`colorTextTertiary`。RGBA 值保留原格式，与实际背景一起判断。控件边界和内容分隔分别读取 `colorBorder` 与 `colorBorderSecondary`。shadcn 对应使用 `background`、`card`、`popover` 及各自 `*-foreground`，边框、输入边界与焦点分别使用 `border`、`input`、`ring`；深色输入边界和内容分隔按实际表面区分。

### Brand assets and modes

`logo-green`、`logo-lime`、`logo-cyan` 固定为现有 Logo 三色，不直接充当界面语义。浅色 C 端、内容与品牌展示可使用 `brand.productAccents.light` 的青色和柠檬色色阶：深色前景配浅色表面，用来丰富封面、类别提示和品牌图形；不表示状态或替代主操作绿。后台、数据密集区保持绿与中性层级；深色继续使用现有配色。预览的 `Logo.jsx` 按原始比例显示浅色 `原色.png` 与深色 `白色.png` 的图形区，配小写 whzhuke 活字。旧 PNG 含历史英文名，接入产品请只用图形区域。

Ant Design 模式：

| 模式 | 官方算法顺序 | 主题／密度 |
| --- | --- | --- |
| `light` | `defaultAlgorithm` | 浅色／舒适 |
| `dark` | `darkAlgorithm` | 深色／舒适 |
| `compact` | `defaultAlgorithm` → `compactAlgorithm` | 浅色／紧凑 |
| `darkCompact` | `darkAlgorithm` → `compactAlgorithm` | 深色／紧凑 |

各模式在官方算法后运行 `cohesionSurfaceAlgorithm`，映射明暗文字、画布、容器、浮层、边界与选中背景。最后运行 `cohesionAccessibilityAlgorithm`，只修正未达阈值的可读文字、链接、占位符、主按钮／危险按钮与主色填充配对；占位符别名由工厂集中配置。生成器检查 408 个配对，正文阈值（4.5:1）、焦点阈值（3:1），禁用与装饰内容排除在正文阈值之外。这是限定配对检查，不是完整 WCAG 认证。

深色主按钮的 `Button.primaryColor` 使用品牌深色容器色（`#101B20`），接入时必须保留组件配置。概览固定浅深样例通过 `ConfigProvider` 的 `inherit: false` 建立完整独立主题，同时显式传入 `compact`／`stopped` 并保留局部 `App` 消息上下文；否则父级深色按钮文字会泄漏到浅色样例。仅调整局部 token 的普通子主题仍可按需继承。CSS 消费者在同一作用域设置 `data-theme` 与 `data-density`，读取 `--ant-token-*`；旧别名仅作兼容。

shadcn 仅有 `light`／`dark` 主题，通过局部 `data-shadcn-theme` 切换，完整变量由同一工厂生成 JSON 与 CSS。Ant Design 的四模式与 408 配对检查不等同于 shadcn 的运行时验证。

**The Source Rule.** 修改各体系的主题源后重新生成对应派生产物与文档摘要；页面和分发包不手写另一套基础 token。

**The Semantic Color Rule.** Logo 资产色只承担品牌识别；正文、链接、主操作与成功、警告、错误、信息状态读取各自语义 token。

## Typography

界面与正文采用头部的官方系统字体栈，代码使用 `typography.code`；中文按系统字体回退。以尺寸、字重、行高与留白建立层级，不额外加载展示字体。金额和表格数据可使用等宽数字。

舒适模式的 `fontSizeHeading1…5` 为（38／30／24／20／16px），正文与辅助文字为（14／12px）；紧凑模式对应（32／26／20／16／14px）与（12／10px）。标题强字重读取 `fontWeightStrong`（600），精确行高读取对应 `lineHeight*`；舒适正文／辅助行盒为（22／20px）。正式 CSS 名称为 `--ant-token-font-size-heading1`，没有 `heading-1`。

shadcn 作用域采用 Tailwind 官方系统无衬线字体、正文（16px／1.5），默认按钮为中等字重（14px／20px）；Input 窄屏为（16px），从（48rem）起为（14px）。具体标题由源码组合决定，不套用 Ant Design 的标题或紧凑字号阶梯。

长文左对齐，建议行宽（65–75 字符），必要说明和错误完整显示。移动输入结合设备与缩放验证可读性，不用紧凑辅助字号承载关键操作。文档标题存在局部响应式调整，不改变全局阶梯。

## Layout

Ant Design 间距基于官方 `sizeUnit`（4px）与 `padding*`／`margin*`；头部摘录舒适模式常用步长，紧凑模式由算法联动调整。`controlHeightSM`／`controlHeight`／`controlHeightLG` 在舒适模式为（24／32／40px），紧凑模式为（21／28／35px）；紧凑默认高度为 28px。触控目标另行保证命中区域，文档手机页头为至少 44px。

shadcn 沿用 Tailwind 间距与源码默认尺寸：Button 和 Input 默认高（36px），Button 默认内边距（8px 16px），含图标时横向缩至（12px）；Card 垂直内边距、分区横向内边距与分区间隔为（24px）。全局紧凑开关只调整 Ant Design；shadcn 页明确保留官方默认比例。两套控件都需另行验证触控命中区域。

各业务按任务选择网格和密度，保持分组、对齐与可伸缩区域；长表格使用局部滚动。以下仅是 `preview/src/` JSX 工具类维护的文档外壳：固定页头（64px）、桌面侧栏（228px）、含内边距的主内容最大宽度（1264px），默认内边距（32px 48px 80px）。最大宽度（1023px）时侧栏收纳到 Drawer；最大宽度（767px）时主内容改为（24px 20px 56px），多栏重排。其他局部响应点服务具体示例；这些外壳尺寸与 Ant Design 组件断点都不强制所有业务页面采用。

## Elevation & Depth

常态内容层级依靠表面、留白与分隔线；Ant Design 菜单、提示、Modal 和 Drawer 使用品牌浮层背景与官方组件阴影。`boxShadow`、`boxShadowSecondary`、`boxShadowTertiary` 的精确值保存在快照和 sidecar 扩展。

shadcn 使用源码中的细边框、Card 轻阴影、Input／outline Button 的微阴影和 Dialog 浮层阴影；数值来自 Tailwind 官方主题，局部主题通过表面与前景变量配对。不把 Ant Design 阴影覆盖到 shadcn 组件。

**The Depth Rule.** 内容区优先用表面、留白与分隔线组织；菜单、对话框和抽屉的前后关系使用官方浮层 token。

## Canvas & Brand Atmosphere

页面画布使用 `colorBgLayout`，卡片、导航和浮层使用各自的容器 Token。明暗表面通过 `surfaces` 集中配置，`canvasAtmosphere` 仅保留给已接入的可选装饰。文档主画布使用纯色，后台和长文避免铺设图形。

品牌封面使用 `brand.cover` 的专用深底、正文、辅助文字和高亮按钮配对。用 `distribution/graphics/cohesion-wave.mjs` 的静态波形延续标志折线的起伏。宽屏将波形放在标题右侧，窄屏置于操作区下方。图形只用于品牌或专题展示，业务按钮仍读取对应组件库的主色。

**The Visual Signature Rule.** 科技感与高级感来自明确的排版层级、精细的材质和有目的的动态反馈，不靠全屏霓虹、过多玻璃面或重复发光边框。whzhuke 绿承担主要操作与交互；浅色 C 端和内容页面可用青色、柠檬色的成对前景与浅表面，以及局部品牌渐变，建立更鲜明的内容节奏。后台、数据密集区和长文维持安静层级；所有产品主题都让成功、警告、错误、信息各自保留语义。首页可使用更鲜明的标题、紧凑的技术标签、局部渐变和有序数字。玻璃材质仅用于固定导航等薄层，面板和长文保持不透明、对比清楚。卡片只在需要表达可操作性或分组时形成独立表面，避免将每段内容都装入卡片。此规则参考 [Apple Human Interface Guidelines · Materials](https://developer.apple.com/design/human-interface-guidelines/materials)：材料用于区分前景导航与背景内容，避免在正文层滥用透明材质。

**The Media Content Rule.** C 端内容页以内容素材和编辑节奏建立活力：一篇重点内容可获得更大的标题、完整封面与独立构图，后续条目恢复统一的栅格、标注和信息层级。图片优先保留素材自身色彩；品牌双色调、裁切框或渐变只用于确实需要归属感的主视觉，不对所有缩略图套滤镜。主色、青色和柠檬色分别服务主要操作、内容发现和次级内容区分；单个内容面只突出一个辅助色，其他色留给 Logo、图像和轻量注记。成熟组件的控件比例和可读性保持原样。

**The Editorial Component Rule.** 内容发现页以一项重点内容建立首屏，再以精选卡片、作者、分类、时长和阅读入口延续浏览；内容管理仍采用可扫描的数据表格与批量操作。共用品牌和组件不要求共用页面密度。排版与布局规范应同时展示任务型工作区和编辑式内容版面，让接入团队能依据目标选择结构，而不是把管理界面缩小后用于 C 端。

**The Signal Graphic Rule.** 波形、轨迹、节点和频谱可表达内容传播、数据关系或媒体状态；静态图形必须在去掉动效后仍能说明它是装饰还是信息。`distribution/graphics/cohesion-signal.svg` 是可用于内容封面、专题主视觉或播放示例的静态信号图，`distribution/graphics/cohesion-field.svg` 用于有留白的品牌背景。两项素材使用固定 Logo 色，均属于装饰图形；不能替代主色、链接或成功／警告／错误／信息语义。接入端应保留纯色背景回退和适当的浅深对比。

**The Motion Meaning Rule.** 只在用户操作、真实媒体状态或信息变化发生时触发动效，例如进度推进、内容切换和焦点转移。页面装饰不自动持续播放；状态文字、进度和关键内容在动画停止时仍可理解。沿用组件与产品的动效 token，优先动画化 opacity 或 transform；系统减少动效或用户暂停时，立即呈现完整的静态状态。媒体内容不同于状态颜色和按钮反馈，三者需分别表达。

连接线、节点和轨道可作为 whzhuke 的辅助图形，在概览、空状态或品牌介绍等有空间的区域使用。优先选择轻量、静态的 SVG 或 CSS 图形，并提供纯色画布回退；纹理只放在页面画布层，高密度表格、表单和长文应位于清晰、不透明的内容表面上，也不在每个卡片内重复装饰。媒体内容可以在主题构图、图片处理与局部色块上变化，同时保留一致的标题、元信息和内容入口规则；此灵感参考 [Muse Group by COLLINS](https://wearecollins.com/case-studies/musegroup/)、[Netflix Queue by Pentagram](https://www.pentagram.com/work/netflix-queue) 与 [Spotify by COLLINS](https://wearecollins.com/case-studies/spotify/)，实际色值仍服从 whzhuke 品牌 Token。

`distribution/graphics/cohesion-field.svg` 是可选的连接场景素材，用于文档壳层和品牌介绍；`distribution/graphics/cohesion-signal.svg` 是可选的波形和轨迹素材，用于内容封面、专题主视觉和媒体状态示例。两者均以固定 Logo 资产色绘制，属于装饰，不替代主色、链接或功能语义色。浅色与深色配对需分别检查背景和前景；减少动效偏好下保持静态即可。

## Shapes

Ant Design 控件采用轻圆角，默认、小型与容器半径来自 `borderRadius`／`borderRadiusSM`／`borderRadiusLG`，见头部 `rounded`。普通描边读取 `lineWidth`（1px）与语义边框色，键盘焦点保留可见轮廓和偏移。头像、开关等服从真实组件形态；移动演示外框、Logo 曲线与品牌光效属于局部表现。

shadcn 基础 `radius` 为（0.625rem）；默认根字号下为（10px），Button／Input 使用基础值减（2px），Card 使用基础值加（4px），分别见 `shadcn-control` 与 `shadcn-card`。Badge 保留完整胶囊形状；不将其统一成 Ant Design 半径。

## Components

主站使用 `ConfigProvider`、真实 Ant Design 组件、官方 `antd/dist/reset.css` 与运行时 CSS-in-JS，通过 `createCohesionTheme({ mode, compact, reducedMotion })` 接入。文档自有布局由 JSX 中的 `tw:` 工具类维护，`preview/tailwind.css` 编译为 `preview/tailwind.generated.css`。可选基础／Orb 的 `styles/cohesion-base.css` 是 `cb:` Tailwind 入口，消费者加载 `distribution/css/cohesion-base.css` 并应用 `cohesion-base.classes.mjs` 的类组合，不再自动重置全局页面。接入见 [分发说明](distribution/README.md)。

shadcn/ui 的 27 个真实基础源码组件位于 `preview/shadcn/components/ui`，通过官方 CLI 获取，保留 variants；本地适配包括 `sc:` 前缀、React 18 的 Button／Input／Textarea `forwardRef`、Field／Card 前缀选择器和作用域 Portal。新增 Accordion、Collapsible、Avatar、InputGroup、Progress、Sonner 供交互扩展组合；Sonner（2.0.8）的主题从当前作用域读取，样式也注入相同 ShadowRoot。该预览是可查阅与接入的参考，现有 `distribution` 主要分发 Ant Design 主题与历史参考，并非双体系生产组件包。shadcn 源码保留上游 MIT 声明；项目自身许可证尚未确定。

- **Buttons：** Ant Design 默认与主按钮移除底部投影，标签字重 500，Tabs 水平间隔 28px。主按钮突出当前任务，默认按钮承接次要操作。默认按钮的横向内边距由 `paddingContentHorizontal - lineWidth` 推导，垂直内边距为 0；hover／active 读取对应状态，loading／disabled 使用真实组件，深色保留工厂中的文字配对。
- **Inputs / Fields：** 默认输入采用容器、边界与可读占位符；hover 使用主色悬停边界，focus 使用主色边界与 `controlOutline`。校验和错误就近说明，占位符不替代标签；头部尺寸摘要来自官方输入组件 token。
- **Tags / Containers：** 普通 Tag 展示分类与元信息，不自动具备筛选行为；语义 Tag 用文字说明状态。`surface-panel` 对应文档静态内容容器，不要求每个内容区使用卡片。
- **Navigation / Overlays：** 默认项使用辅助文字，当前项采用主色与浅填充，并标记 `aria-current`。Modal／Drawer 关闭后恢复焦点；共享 `useFocusReturn` 同时处理状态边沿和关闭回调，进入动画中按 Escape 仍归还有效触发器；移动导航选路后聚焦主要内容。

shadcn 页以“预设与 token／组件与状态／产品组合／Transitions 动效”四个页签展示真实交互：Button 包含主、outline、secondary、ghost、link 与危险 variants；Button／Badge 的实体状态读取品牌变量，Input 等控件保留清晰的实色焦点环（3px）和背景间隔（2px），错误使用 `aria-invalid` 与文字。Radix 负责 Dialog、AlertDialog、Select、DropdownMenu、Tooltip 等交互与焦点；场景为本地演示，偏好示例可保存到 localStorage。

Radix Select 默认使用 `position="popper"` 与 `align="start"` 锚定触发器；内容类不添加 `sc:relative`，因为重要级 Tailwind 工具类会覆盖 Radix 的行内定位。Dialog／Select 锁定页面滚动时，`body[data-scroll-locked]` 按 `--removed-body-scroll-bar-size` 缩窄自身宽度，抵消视口滚动条隐藏后的扩张；不同时启用 `scrollbar-gutter: stable`，避免重复预留间距。

Transitions 扩展位于 `preview/shadcn/transitions/`，包括（43 项）独立编写的 React 组件。它们参考 [Transitions.dev 的公开演示](https://transitions.dev/detail.html?t=card-resize)，含（32 项）Free 与（11 项）Pro 公开演示的自主实现，不复制其 recipe 或付费源码，也不声明为 shadcn/ui 官方组件。六类用途为布局与导航、浮层与通知、输入与操作、反馈与智能状态、数字与文本、视觉与交互；同一画廊可搜索、筛选、重放、暂停和深链定位，舞台只挂载当前真实组件，没有 iframe。组件复用现有语义颜色、尺寸、圆角及 Radix 规则。

**The CSS First Rule.** 新增动效能用 CSS3 时优先采用过渡或关键帧；需要动态脚本补间时优先 Anime.js，状态与输入事件由 React 负责。

当前（42 项）扩展使用 CSS3；拖放落位通过 CSS3 配合 Anime.js（4.5.0）直接跟随指针，未放入时按公开观察的（500ms）弹性曲线直接归位，放入后图像（400ms）显现，提供键盘替代。外部 API 为 `TransitionDemoProps { stopped: boolean; replayKey: number }`：暂停保留可见结果，replayKey 变化触发对应示例的下一次演示。共同 Hook 监听系统减少动效和页面隐藏，画廊另管理局部／全局暂停与舞台离屏；卸载时清理定时器、监听和脚本动画。组件动效各自表达状态关系，不要求统一为基础控件的 150ms；进出、错峰及多阶段节奏按 [43 项官网对照](docs/transitions-fidelity-2026-10-19.md) 逐项维护。Panel／Accordion 将视觉插值放在内部 motion 层，避免 Radix 尺寸测量阶段临时关闭过渡；Tooltip 采用官方 `disableHoverableContent` 保持跨按钮提示连续，Accordion 局部清除默认旋转后使用 scaleY 形变。接入源码、CSS 与依赖见 [README](README.md#transitions-交互扩展)。

Pro 的图片、烟雾、彩屑分别位于 `pro-image.tsx`、`pro-smoke.tsx`、`pro-confetti.tsx`，使用 `sc:` 工具类，`effects.tsx` 保留兼容导出；同名旧 CSS 已移除。图片保留（48 列）、（450ms）展开／（350ms）收回与 Dialog 焦点；烟雾保留（540ms）连续材质柔化、转动、下沉和结束事件交接；彩屑保留（38–88 片）预计算轨迹及约（3–4 秒）尾段，改由 `MotionStyles` 将结构化 frames 写入实例拥有的 CSSOM/adopted sheet。静态（63 组）关键帧位于 `motion.config.mjs`，正式 Tailwind 插件只生成 keyframes，不代替 JSX 布局工具类。三项品牌图形与 Canvas 近似边界保持，当前接入见 [迁移记录](docs/tailwind-migration-2026-10-19.md)。

双体系预览在开放 ShadowRoot 内注入 Tailwind preflight、utility 与 shadcn 布局；浮层 Portal 保留在同一作用域，避免 Ant Design reset、Tailwind 基础与局部主题互相覆盖。构建器从实际（41 个）`@property` 自动生成最低 `properties` 层初值，以保留边框、阴影、焦点环及状态优先级。普通单体系 shadcn 产品可按官方方式使用全局 Tailwind，无需复制文档站的 ShadowRoot 包装。

文档 Shell 使用公开 `ConfigProvider` 的固定外层动效边界与内层 `inherit: false` 真实主题，避免 Ant Design 首次 `motion: false` 引入 Provider 时重建整棵子树。首次暂停／恢复和系统减少动效已实测保留同一输入的未保存值与同一图片 Dialog；正常（200／300ms）动效及 token 切换有效。此为双体系文档状态稳定性适配，不使用 Ant Design 内部 API 或新增依赖补丁，也不改变普通产品的官方主题接入方式。

Radix 的 roving-focus、menu 与 focus-scope 在本预览构建中读取开放 ShadowRoot 内的实际焦点，修复 `document.activeElement` 只返回宿主时菜单 Home／方向键停在末项的问题。适配在 `scripts/radix-shadow-focus.mjs` 校验上游精确版本与替换位置；不修改安装包、浏览器原型或普通 DOM 行为。

Ant Design 普通交互使用官方 `motionDurationFast`／`Mid`／`Slow`（100／200／300ms）与对应缓动，组件沿用各自 motion token。全局暂停和系统 `prefers-reduced-motion` 同时控制 `motion:false`、过渡与无限循环，包括 loading 图标、Spin、Skeleton 和品牌动效；文字与结果持续可见。动效不承载唯一信息。

产品可选用 `theme/tailwind-cohesion-motion.mjs` 的实用配方：路由只重入内容区（240ms、8px）；Modal／Drawer 正文与组件原生空间转换同时开始轻入（220ms、8px）；Dropdown 与 Select 的短菜单项顺序淡入（180ms、每项间隔不超过 24ms，总延迟不超过 90ms）；明确可进入或含操作的卡片在 hover／focus-within 时上移 3px 并增加阴影。不要给长列表、数据表或每次筛选结果套逐项入场；筛选优先保持位置稳定并用局部状态反馈。页面动画只在 route key 变化时触发，过滤器、输入和选项变化不重播整页。

实现参考 [Vercel Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md) 对可见焦点、减少动效与高性能 transform／opacity 动画的建议；所有配方均有键盘聚焦和减少动效边界。

自定义动画遵守同一减少动效边界：系统 `prefers-reduced-motion` 会关闭配方；用户级暂停时，在根节点设 `data-motion="reduced"`。其余内容直接呈现最终状态，不使用透明首帧、冻结中的退场或动画作为唯一反馈。菜单仅对短选项组错峰，键盘焦点、关闭与焦点返回继续由 Ant Design／Radix 管理。

shadcn 保留 Tailwind 默认状态过渡（150ms）及源码浮层动效；局部 `stopped` 通过 `data-motion="paused"` 让循环静止，将有限动画的时长与延迟归零并完成，关闭过渡。系统减少动效采用相同的静态结果原则。Dialog 进入与退出都需完成，不能冻结透明首帧或阻止 Presence 卸载；焦点环和错误状态持续可见。

动效页保留原库全部（27 类）历史组件参考，包含（15 个）JavaScript 控制器与（12 个）CSS 片段；一次只挂载一个隔离 iframe 舞台，可选择、操作和重放。参考通过语义变量适应浅深主题，不覆盖两套基础组件的内置状态；新增 43 项 shadcn 扩展不依赖这些历史 iframe 或控制器。

品牌实验默认收起、选择性使用：ThinkingOrb 提供完整（9 种）智能状态，BorderBeam 提供完整（5 种）预设，用于有意义的强调；常规等待优先使用标准加载。实验局部暂停服从全局暂停，切换和卸载清理控制器与循环，不改变组件基础。当前移动示例是响应式 Web；原生 APP、小程序组件及平台转换器尚未实现。

`.impeccable/design.json` 的两套 HTML／CSS 标本仅供规范面板在 shadow DOM 展示静态外观，变量附有默认值。它们不提供 React 状态、业务校验、路由、弹层或焦点管理，生产界面使用真实组件。

## Do's and Don'ts

### Do:

- Do 分别通过 createCohesionTheme 或 create-shadcn-theme 的生成变量接入对应体系，保持共享品牌来源与各自官方比例。
- Do 在浅深主题下保留任务结构、状态意义和操作层级；Ant Design 两种密度服从其官方算法。
- Do 为固定独立主题样例隔离 ConfigProvider 继承，并让 shadcn 浮层留在相同主题作用域。
- Do 给表单提供可理解的标签、校验与恢复方式；给图标操作提供可访问名称。
- Do 为触控场景单独保证命中区域，并验证窄屏、键盘、焦点恢复和减少动效。
- Do 在新增交互动效中先采用 CSS3，需要动态脚本补间时优先 Anime.js；保留可见状态与键盘替代。
- Do 明示演示数据与品牌实验的边界，并在真实产品接入后验证其设备与辅助技术范围。

### Don't:

- Don't 用 Logo 三色直接替代正文、链接、表单状态或主按钮语义。
- Don't 将深色种子当成最终派生主色，或省略深色 Button.primaryColor 的配对。
- Don't 把官方 Neutral 原值误写成当前品牌成品，也不要把 Ant Design 的 compactAlgorithm、reset 或组件尺寸套到 shadcn。
- Don't 逐页重设字体、圆角、色阶或控件高度，以免绕过官方算法和统一修正。
- Don't 将文档站外壳、静态标本或移动 Web 演示当作所有业务和原生平台的强制模板。
- Don't 仅用颜色或动画传达结果，也不要在暂停或系统减少动效时继续运行循环。
- Don't 将自主 Transitions 扩展标记为官方 Pro 源码，或将历史参考 iframe 当成 shadcn 组件实现。
- Don't 将现有对比度与浏览器检查表述为完整 WCAG 符合性或全部平台实现。
