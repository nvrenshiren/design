# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

逐科（whzhuke）的产品、设计与研发团队，共同维护跨业务视觉和交互的一致性。设计系统供管理后台、C 端产品、服务体验和商业项目参考，覆盖视觉风格、组件选择、页面组合、交互与动效；客户品牌项目按项目约定沿用客户自己的品牌资产。

## Product Purpose

建立公司级可复用设计语言，覆盖全局品牌规则、基础组件、产品组合模式及动效。逐科自有产品共享 whzhuke 品牌特征，同时针对管理后台、C 端和商业页面保留适合各自任务的布局与内容表达；客户品牌项目复用设计方法，不默认覆盖客户品牌。成功意味着同一套规则能在多业务场景中保持清晰、专业、现代且可用，并能通过真实交互预览验证。

## Operating Context

仓库当前提供静态 Web 文档与预览、CSS/JSON token、React 参考封装、动效参考源码以及静态拷贝分发包。规范覆盖 PC Web、H5、小程序与 APP，实际原生组件及平台转换器尚未实现。

## Capabilities and Constraints

- 支持静态部署、可操作预览、浅深主题、响应式布局、键盘操作与减少动效；兼容 Token 和分发边界见 [README](README.md) 与 [分发说明](distribution/README.md)。
- 预览基于 Ant Design 与 shadcn/ui 展示真实组件；两套体系都映射 whzhuke 品牌语义，但产品接入时应选定合适的基础体系并保持一致。
- 页面、组件、Transitions 和品牌基础样式中的自有布局与状态样式使用 Tailwind；静态动效由插件生成，运行时彩屑使用结构化 CSSOM。生成产物、第三方样式及 Token 快照属于必要资源。实现边界见 [Tailwind 迁移记录](docs/tailwind-migration-2026-10-19.md)。
- 动效优先采用 CSS；需要补间时使用现有 Anime.js。示例只实现公开演示范围内的自主版本，不复制付费私有源码，也不宣称逐像素或全设备性能一致。
- 演示数据、性能结论和平台能力以仓库中可复核的证据为准；原生 APP 与小程序组件、转换器尚未实现。

## Brand Commitments

- 逐科官方英文标识为小写 `whzhuke`；对外品牌名使用“逐科 / whzhuke”。
- 保留逐科中文名称及现有 Logo 图形。
- Logo 三色固定为 #42A136、#B1C640、#17A4BD。
- 用户授权对其余全局、组件和动画进行全面重设计，以体现互联网公司的专业与现代审美。

## Evidence on Hand

- `theme/cohesion-theme.json` 是 Ant Design 品牌配置；`theme/create-theme.mjs` 负责主题派生，`tokens/` 保存生成快照。
- `theme/shadcn-preset.json` 保留 shadcn 官方预设来源；`theme/create-shadcn-theme.mjs` 派生 whzhuke 品牌主题，组件与主题作用域位于 `preview/shadcn/`。
- `preview/shadcn/transitions/` 提供 43 项自主交互扩展；`reference/` 与 `vendor/` 保存旧动效参考的源码及可运行资源。接入边界见 [Transitions 说明](docs/shadcn-transitions-2026-10-19.md) 与 [分发说明](distribution/README.md)。
- 逐科产品的品牌应用与跨端指导见 `#identity`。应用场景目录在 `preview/src/scenarios.mjs` 维护，`#patterns` 把页面布局、组件选择、状态与适配建议和可操作示例放在一起。
- 概览品牌封面使用 `brand.cover` 和静态 `distribution/graphics/cohesion-wave.mjs`。
- C 端媒体样板使用 `distribution/graphics/cohesion-signal.svg` 和固定 Logo 三色；装饰素材不承担功能状态语义。
- 当前源码、生成产物和已知限制以 `README.md`、`DESIGN.md`、主题工厂及 [一致性审计记录](docs/design-system-consistency-audit-2026-11-03.md) 为准；带日期的验证结果仅适用于所列版本与范围。

## Product Principles

1. 逐科自有产品共享 whzhuke 品牌核心；客户品牌项目默认继承规则与方法，保留客户身份。
2. 产品场景按用户任务、内容密度和平台组合，不强制使用同一种页面模板。
3. 组件必须有明确用途、真实行为和可理解状态；每个产品选择合适的主要组件体系并保持一致。
4. 品牌识别与功能语义分别维护，装饰不能替代信息或状态表达。
5. 规范、预览与分发保持可验证的一致性。
