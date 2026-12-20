import React from 'react';
import { Avatar, Tag, theme } from 'antd';
import { themeSource } from '../../../theme/create-theme.mjs';

function useEditorialTokens(mode = 'light') {
  const { token } = theme.useToken();
  const accents = mode === 'light' ? themeSource.brand.productAccents.light : null;
  return {
    '--editorial-surface': token.colorBgContainer,
    '--editorial-subtle': token.colorFillAlter,
    '--editorial-line': token.colorBorderSecondary,
    '--editorial-ink': token.colorText,
    '--editorial-muted': token.colorTextSecondary,
    '--editorial-cyan': accents?.cyan.ink ?? token.colorPrimary,
    '--editorial-cyan-wash': accents?.cyan.wash ?? token.colorPrimaryBg,
    '--editorial-lime': accents?.lime.ink ?? token.colorPrimary,
    '--editorial-lime-wash': accents?.lime.wash ?? token.colorPrimaryBg,
  };
}

export function EditorialTypeSpecimen({ mode = 'light' }) {
  return <section className="ds-editorial-type tw:overflow-hidden tw:rounded-[14px] tw:[border:1px_solid_var(--editorial-line)] tw:bg-[var(--editorial-surface)]" style={useEditorialTokens(mode)} aria-label="编辑式内容排版示例">
    <div className="tw:flex tw:items-center tw:justify-between tw:gap-4 tw:p-[15px_22px] tw:[border-bottom:1px_solid_var(--editorial-line)] tw:text-[var(--editorial-muted)] tw:[font-size:10px] tw:[letter-spacing:.1em] tw:at-most-480:px-4"><span>whzhuke / FIELD NOTES</span><span className="tw:tabular-nums">ISSUE 04 · 2026</span></div>
    <div className="tw:grid tw:[grid-template-columns:1fr_1fr] tw:min-h-[320px] tw:at-most-767:[grid-template-columns:1fr]">
      <article className="tw:flex tw:flex-col tw:justify-center tw:p-[32px_38px] tw:at-most-767:p-6">
        <span className="tw:text-[var(--editorial-cyan)] tw:[font-size:10px] tw:[letter-spacing:.13em] tw:font-semibold">观察 · 内容与技术</span>
        <h2 className="tw:max-w-[13ch] tw:m-[13px_0_12px] tw:text-[var(--editorial-ink)] tw:[font-size:clamp(28px,3.4vw,42px)] tw:leading-[1.17] tw:[letter-spacing:-.04em] tw:font-semibold">设计如何让内容，<br />产生连接。</h2>
        <p className="tw:max-w-[48ch] tw:m-0 tw:text-[var(--editorial-muted)] tw:[font-size:13px] tw:leading-[1.85]">清晰的层级让观点被读懂，稳定的界面语言让体验自然延续。品牌表达与阅读秩序可以同时成立。</p>
        <div className="tw:flex tw:items-center tw:gap-3 tw:mt-6 tw:pt-5 tw:[border-top:1px_solid_var(--editorial-line)]"><Avatar size={32} className="tw:bg-[var(--editorial-cyan-wash)]! tw:text-[var(--editorial-cyan)]!">周</Avatar><div className="tw:flex tw:flex-col tw:gap-[2px]"><strong className="tw:text-[var(--editorial-ink)] tw:[font-size:11px]">周予 · 编辑</strong><span className="tw:text-[var(--editorial-muted)] tw:[font-size:10px]">阅读 6 分钟 · 2026.11.13</span></div><Tag className="tw:ml-auto! tw:m-0!">专题</Tag></div>
      </article>
      <figure className="tw:relative tw:m-0 tw:min-h-[300px] tw:overflow-hidden tw:bg-[#0D302E] tw:at-most-767:min-h-[230px]"><img className="tw:absolute tw:inset-0 tw:h-full tw:w-full tw:object-cover" src="./dist/graphics/cohesion-signal.svg" alt="逐科青绿与青蓝品牌色组成的抽象声波图形" /><figcaption className="tw:absolute tw:inset-x-0 tw:bottom-0 tw:p-5 tw:text-[rgba(255,255,255,.74)] tw:[font-size:10px] tw:[letter-spacing:.08em] tw:[background:linear-gradient(transparent,rgba(4,20,20,.72))]">SIGNAL / STORY / EXPERIENCE</figcaption></figure>
    </div>
  </section>;
}

export function EditorialLayoutSpecimen({ mode = 'light' }) {
  return <div className="ds-editorial-layout tw:grid tw:[grid-template-columns:.86fr_1.14fr] tw:gap-4 tw:at-most-767:[grid-template-columns:1fr]" style={useEditorialTokens(mode)}>
    <article className="tw:min-w-0 tw:rounded-[14px] tw:bg-[var(--editorial-surface)] tw:[border:1px_solid_var(--editorial-line)] tw:p-6">
      <span className="tw:text-[var(--editorial-muted)] tw:[font-size:10px] tw:[letter-spacing:.1em]">01 / PRODUCT WORKSPACE</span><h3 className="tw:m-[11px_0_5px] tw:text-[var(--editorial-ink)] tw:[font-size:18px] tw:font-semibold">任务优先</h3><p className="tw:m-0 tw:text-[var(--editorial-muted)] tw:[font-size:12px] tw:leading-[1.75]">把高频操作和需要比较的数据放在容易扫描的位置。</p>
      <div className="tw:flex tw:flex-col tw:gap-2 tw:mt-6">{[['待审核内容', '12 项'], ['本周发布', '08 篇'], ['素材更新', '03 项']].map(([label, value], index) => <div key={label} className="tw:flex tw:items-center tw:justify-between tw:gap-3 tw:rounded-[8px] tw:bg-[var(--editorial-subtle)] tw:px-3 tw:py-[10px]"><span className="tw:flex tw:items-center tw:gap-2 tw:text-[var(--editorial-ink)] tw:[font-size:11px]"><i className={`tw:size-[6px] tw:rounded-full ${index === 0 ? 'tw:bg-[var(--editorial-cyan)]' : index === 1 ? 'tw:bg-[var(--editorial-lime)]' : 'tw:bg-[#42A136]'}`} aria-hidden="true" />{label}</span><strong className="tw:text-[var(--editorial-muted)] tw:[font-size:11px] tw:font-medium">{value}</strong></div>)}</div>
    </article>
    <article className="tw:relative tw:flex tw:min-h-[260px] tw:min-w-0 tw:flex-col tw:justify-end tw:overflow-hidden tw:rounded-[14px] tw:bg-[#102D2D] tw:p-7 tw:text-white tw:at-most-480:p-5"><img className="tw:absolute tw:inset-0 tw:h-full tw:w-full tw:object-cover tw:opacity-75" src="./dist/graphics/cohesion-signal.svg" alt="" aria-hidden="true" /><div className="tw:relative tw:z-1 tw:max-w-[42ch]"><span className="tw:text-[#A5E9C3] tw:[font-size:10px] tw:[letter-spacing:.12em]">02 / EDITORIAL FIELD</span><h3 className="tw:m-[12px_0_7px] tw:[font-size:26px] tw:leading-[1.24] tw:[letter-spacing:-.03em] tw:font-semibold">内容优先</h3><p className="tw:m-0 tw:text-[rgba(255,255,255,.76)] tw:[font-size:12px] tw:leading-[1.8]">用主次封面、分类、作者和阅读线索建立阅读节奏。使用同一品牌语言，服务不同的信息任务。</p><div className="tw:flex tw:items-center tw:gap-2 tw:mt-5 tw:text-[rgba(255,255,255,.72)] tw:[font-size:10px]"><span className="tw:inline-block tw:h-[3px] tw:w-5 tw:rounded-full tw:bg-[#42A136]" /><span className="tw:inline-block tw:h-[3px] tw:w-5 tw:rounded-full tw:bg-[#B1C640]" /><span className="tw:inline-block tw:h-[3px] tw:w-5 tw:rounded-full tw:bg-[#17A4BD]" />品牌资产固定，版面可以变化</div></div></article>
  </div>;
}
