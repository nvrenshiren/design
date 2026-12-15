import React from 'react';
import { Typography } from 'antd';
import { ArrowUpRight, Download } from 'lucide-react';
import { themeSource } from '../../../theme/create-theme.mjs';
import { PageHeading } from './PageHeading.jsx';
import { Wave, coverStyle } from './BrandArtwork.jsx';
import { Logo } from '../Logo.jsx';

const applications = [
  ['管理后台', '在导航、主操作和焦点中保留品牌绿。表格采用平静的中性底色，让异常和待处理状态先被看见。', 'content'],
  ['内容与服务', '把封面、作者和服务信息放在首位。青色或青柠色辅助分类，关键操作使用统一的主题色。', 'mobile'],
  ['商业展示', '首屏只保留一处高对比视觉，让标题、示例和主行动形成阅读顺序。跨品牌合作遵循对方的标识规范。', 'commercial'],
];

const targets = [
  ['桌面 Web', '支持键盘导航、可见焦点和弹层焦点返回。紧凑密度用于频繁的比较与录入。'],
  ['移动 Web', '优先单列，触控目标建议至少 44 × 44 CSS px。固定操作栏避开键盘与底部安全区。'],
  ['微信小程序', '按实际胶囊位置和安全区安排顶部内容。根据渲染器映射颜色、字号与布局单位。'],
  ['原生 App', '沿用平台导航和返回手势。iOS 按 pt、Android 按 dp 设计，跟随系统字体缩放与减少动效偏好。'],
];

export default function Identity() {
  return <div className="tw:[&>section]:mt-10 tw:[&_h2]:text-[22px] tw:[&_h2]:font-semibold tw:[&_h2]:mb-4 tw:[&_p]:leading-[1.9]">
    <PageHeading title="品牌识别" description="逐科旗下产品共用标志、名称和操作语义。根据用户任务调整内容密度、图形面积和动效强度。" />
    <div className="tw:grid tw:grid-cols-2 tw:gap-5 tw:at-most-700:grid-cols-1 tw:at-most-700:gap-3">
      {['light', 'dark'].map(mode =>
        <div className="tw:flex tw:flex-col tw:rounded-xl tw:p-5 tw:[border:1px_solid_var(--ds-line)] tw:bg-[var(--surface)] tw:text-[var(--ds-ink)]"
          style={{ '--ds-ink': themeSource.surfaces[mode].colorText, '--surface': themeSource.surfaces[mode].colorBgContainer }} key={mode}>
          <span className="tw:text-[13px]">{mode === 'light' ? '浅底 · 原色标志' : '深底 · 反白标志'}</span>
          <div className="tw:flex tw:justify-center tw:items-center tw:h-40 tw:at-most-767:h-28 tw:[&_.ds-logo]:scale-150">
            <Logo compact mode={mode} />
          </div>
        </div>)}
    </div>
    <p className="tw:text-[var(--ds-muted)] tw:mt-4">中文名称为「逐科」，英文标识为小写 whzhuke。保持图形原始比例，与产品名称之间留出清晰间隔。复杂背景上优先增加纯色衬底。</p>
    <section>
      <h2>标志标准色</h2>
      <div className="tw:grid tw:grid-cols-3 tw:gap-4 tw:at-most-700:gap-2">
        {Object.entries(themeSource.brand.logo).map(([key, color]) =>
          <div key={key}>
            <div className="tw:h-24 tw:at-most-700:h-16 tw:rounded-lg tw:bg-[var(--swatch)]" style={{ '--swatch': color }} />
            <div className="tw:mt-3 tw:flex tw:justify-between tw:items-center tw:flex-wrap tw:gap-1">
              <strong>{{green:'逐科绿', lime:'青柠', cyan:'青蓝'}[key]}</strong>
              <Typography.Text copyable className="tw:font-mono tw:text-xs">{color}</Typography.Text>
            </div>
          </div>)}
      </div>
      <p className="tw:mt-5 tw:text-[var(--ds-muted)]">标准色用于识别品牌。按钮、链接、选中项与状态提示使用<a href="#colors">主题语义色</a>，以适应浅色与深色背景。</p>
    </section>
    <section>
      <h2>图形与使用场景</h2>
      <div style={coverStyle} className="tw:relative tw:overflow-hidden tw:rounded-xl tw:bg-[var(--cover-background)] tw:text-[var(--cover-text)] tw:p-9 tw:at-most-767:p-[24px_20px_166px]">
        <Wave />
        <div className="tw:relative tw:max-w-[22em] tw:at-most-1250:max-w-[18em]">
          <h3 className="tw:text-xl tw:mb-3 tw:font-semibold">信号波形</h3>
          <p className="tw:text-[var(--cover-secondary)] tw:mb-6">从标志的折线延伸出连续波形，用于品牌介绍或专题封面。左侧留给标题与操作，图形只作装饰。</p>
          <a href="./dist/graphics/cohesion-wave.mjs" download className="tw:inline-flex tw:items-center tw:gap-2 tw:text-[var(--cover-accent)] tw:hover:underline tw:min-h-11"><Download size={16} />下载 Canvas 绘制模块</a>
        </div>
      </div>
      {applications.map(([title, body, tab]) =>
        <a href={'#patterns?tab=' + tab} key={tab} className="tw:flex tw:gap-5 tw:py-5 tw:[border-bottom:1px_solid_var(--ds-line)] tw:items-center tw:at-most-700:items-start tw:text-[var(--ds-ink)] tw:hover:text-[var(--ds-primary)]">
          <div className="tw:flex-1 tw:grid tw:grid-cols-[140px_1fr] tw:items-center tw:at-most-700:grid-cols-1 tw:gap-2">
            <strong>{title}</strong><p className="tw:text-[var(--ds-muted)] tw:m-0">{body}</p>
          </div><ArrowUpRight size={17} />
        </a>)}
    </section>
    <section>
      <h2>跨端适配</h2>
      <dl className="tw:grid tw:grid-cols-[150px_1fr] tw:gap-y-5 tw:at-most-700:grid-cols-1 tw:at-most-700:gap-y-2">
        {targets.map(([name, copy]) => <React.Fragment key={name}>
          <dt className="tw:font-semibold tw:leading-7">{name}</dt><dd className="tw:text-[var(--ds-muted)] tw:m-0 tw:leading-7 tw:at-most-700:mb-3">{copy}</dd>
        </React.Fragment>)}
      </dl>
      <a className="tw:inline-flex tw:items-center tw:gap-2 tw:min-h-11" href="./platforms.md" target="_blank" rel="noreferrer">查看完整跨端规范 <ArrowUpRight size={15} /></a>
    </section>
  </div>;
}
