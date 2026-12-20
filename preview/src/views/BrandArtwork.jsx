import { themeSource } from '../../../theme/create-theme.mjs';
import React, { useLayoutEffect, useRef, useId } from 'react';
import { ArrowRight, ArrowUpRight, Boxes } from 'lucide-react';
import { drawBrandWave } from '../../../distribution/graphics/cohesion-wave.mjs';

export const coverStyle = Object.fromEntries(
  Object.entries(themeSource.brand.cover).map(([name, color]) => ['--cover-' + name, color])
);

export function Wave() {
  const canvas = useRef(null);
  useLayoutEffect(() => { drawBrandWave(canvas.current); }, []);
  return <canvas ref={canvas} width="1600" height="840" aria-hidden="true"
    className="tw:absolute tw:right-0 tw:bottom-0 tw:h-full tw:w-[68%] tw:pointer-events-none tw:at-most-900:w-[64%] tw:at-most-767:w-[113%] tw:at-most-767:h-[44%] tw:at-most-767:[mask-image:linear-gradient(transparent,black_20%)]" />;
}

export function BrandCover() {
  return <header style={coverStyle} className="ds-overview-lead tw:relative tw:isolate tw:overflow-hidden tw:rounded-[18px] tw:bg-[var(--cover-background)] tw:text-[var(--cover-text)] tw:p-[48px_52px] tw:at-most-1250:p-9 tw:at-most-767:p-[30px_24px_182px] tw:at-most-360:px-5">
    <Wave />
    <div className="tw:relative tw:z-10">
      <div className="tw:flex tw:items-center tw:gap-3 tw:text-[14px] tw:font-medium tw:tracking-[.035em] tw:text-[var(--cover-accent)]">
        <svg aria-hidden="true" width="27" height="16" viewBox="0 0 27 16" fill="none" strokeWidth="3.3">
          <path d="M2 15L10 1" stroke="#24ceee" /><path d="M9 15L17 1" stroke="#55efae" /><path d="M16 15L24 1" stroke="#c4eb62" />
        </svg>
        whzhuke Design System
      </div>
      <h1 className="tw:my-5 tw:text-[clamp(44px,4.1vw,60px)] tw:leading-[1.18] tw:tracking-[-.035em] tw:font-bold tw:at-most-767:text-[clamp(30px,9vw,40px)] tw:at-most-767:my-4">逐科设计系统</h1>
      <p className="tw:m-0 tw:text-[16px] tw:leading-[1.85] tw:text-[var(--cover-secondary)] tw:at-most-1250:text-[15px] tw:at-most-767:text-sm tw:at-most-767:max-w-[26em]">
        逐科旗下产品的设计与开发指南，<br />涵盖视觉规范、组件用法与业务场景。
      </p>
      <div className="tw:flex tw:flex-wrap tw:gap-3 tw:mt-8 tw:at-most-767:mt-6 tw:[&_a]:inline-flex tw:[&_a]:items-center tw:[&_a]:gap-2.5 tw:[&_a]:rounded-lg tw:[&_a]:h-11 tw:[&_a]:px-5 tw:[&_a]:font-medium tw:[&_a]:text-[15px] tw:[&_a]:transition-colors tw:at-most-480:[&_a]:px-4 tw:at-most-480:[&_a]:text-sm tw:at-most-360:[&_a]:px-3 tw:[&_a:focus-visible]:outline-white">
        <a href="#patterns" className="tw:bg-[var(--cover-button)] tw:text-[var(--cover-buttonText)] tw:hover:bg-[var(--cover-buttonHover)] tw:active:bg-[var(--cover-buttonActive)]">场景指南 <ArrowRight size={17} /></a>
        <a href="#components" className="tw:border tw:border-solid tw:border-white/30 tw:bg-white/5 tw:text-[var(--cover-text)] tw:hover:bg-white/15 tw:active:bg-white/20"><Boxes size={17} /> 浏览组件</a>
      </div>
    </div>
  </header>;
}

function ColorArt() {
  const id = useId();
  return <svg viewBox="0 0 320 150" fill="none">
    <defs>
      {[
        ['#DEFA76','#89D70C','#46B450'],
        ['#4DE7F9','#00AEC5','#008FAD'],
        ['#65F1AC','#00CA80','#029264']
      ].map(([a,b,c], i) => <linearGradient id={id+i} key={i} x1=".2" x2=".9" y2="1">
        <stop stopColor={a} /><stop offset=".56" stopColor={b} /><stop offset="1" stopColor={c} />
      </linearGradient>)}
    </defs>
    {[[160,53],[133,95],[187,95]].map(([x,y], i) =>
      <circle key={i} cx={x} cy={y} r="37.5" fill={`url(#${id+i})`} className="tw:mix-blend-multiply" />)}
  </svg>;
}

function TypeArt() {
  const id = useId();
  return <svg viewBox="0 0 320 150" fill="none">
    <defs><linearGradient id={id} x2="1" y2="1"><stop stopColor="#194558"/><stop offset=".9" stopColor="#047f87"/></linearGradient></defs>
    <g stroke="#418e9b" strokeWidth=".7">
      <path d="M50 40H270M50 111H270M98 19V131M222 19V131" opacity=".6"/>
      <path d="M50 59H270M50 130H270" opacity=".5" strokeDasharray="3 4"/>
      {[[98,40],[222,40],[98,111],[222,111]].map(([x,y]) => <rect key={x+y} x={x-2} y={y-2} width="4" height="4" fill="#fff"/>)}
    </g>
    <text x="158" y="111" fill={`url(#${id})`} fontFamily="Arial, sans-serif" fontSize="100" fontWeight="500" letterSpacing="-5" textAnchor="middle">Aa</text>
  </svg>;
}

function LayoutArt() {
  const id = useId();
  return <svg viewBox="0 0 320 150" fill="none">
    <defs>
      <linearGradient id={id} x1="0" x2="1" y2=".8"><stop stopColor="#afceff"/><stop offset="1" stopColor="#4d78eb"/></linearGradient>
    </defs>
    <g stroke="#88a8ee" strokeWidth=".7" opacity=".47">
      <path d="M30 44L212 135M90 14L272 105M30 105L212 14M90 135L272 44" strokeDasharray="3 4"/>
    </g>
    {[2,1,0].map(i =>
      <g key={i} transform={`translate(160 ${18+i*24}) matrix(1 .5 -1 .5 0 0)`}>
        <rect x="0" y="3" width="73" height="73" rx="5" fill="#416dd5" opacity={i ? .26 : .85}/>
        <rect width="73" height="73" rx="5" fill={i ? '#dae8ff' : `url(#${id})`} fillOpacity={i ? .84 : 1} stroke={i ? '#85aaf9' : '#7098f4'} />
        <path d="M0 19H73M22 19V73" stroke="white" strokeWidth="2.2"/>
      </g>)}
  </svg>;
}

export const foundations = [
  { id: 'colors', title: '色彩与主题', description: '品牌色、语义色与明暗主题', art: ColorArt, surface: 'tw:bg-[linear-gradient(115deg,#f1fbf5,#dcf6ea)]' },
  { id: 'typography', title: '字体与排版', description: '字体、字号与内容层级', art: TypeArt, surface: 'tw:bg-[linear-gradient(115deg,#effbfc,#d9f3f4)]' },
  { id: 'layout', title: '布局与层级', description: '栅格、间距与界面层次', art: LayoutArt, surface: 'tw:bg-[linear-gradient(115deg,#f3f7ff,#e4edff)]' },
];

export function FoundationLinks() {
  return <section className="ds-foundation-links">
    <h2>设计基础</h2>
    <div className="tw:grid tw:grid-cols-3 tw:gap-5 tw:at-most-1250:gap-4 tw:at-most-767:grid-cols-1">
      {foundations.map(({ id, title, description, art: Art, surface }) =>
        <a key={id} href={'#'+id} className="ds-editorial-link tw:group tw:rounded-[14px] tw:overflow-hidden tw:bg-[var(--ds-bg)] tw:border tw:border-solid tw:border-[var(--ds-line)] tw:text-[var(--ds-ink)] tw:transition-[border-color,box-shadow] tw:hover:border-[var(--ant-token-color-primary-border)] tw:hover:shadow-sm tw:at-most-767:flex tw:at-most-767:items-stretch">
          <div aria-hidden="true" className={`tw:flex tw:justify-center tw:items-center tw:h-[clamp(130px,11vw,166px)] tw:at-most-767:h-auto tw:at-most-767:w-[33%] tw:overflow-hidden tw:[&_svg]:w-full tw:[&_svg]:h-full tw:at-most-767:[&_svg]:w-[155%] tw:[&_svg]:transition-transform tw:[&_svg]:duration-300 tw:motion-safe:group-hover:[&_svg]:scale-105 tw:in-[[data-theme=dark]]:[background:#142e35] tw:in-[[data-theme=dark]]:[&_circle]:mix-blend-screen tw:in-[[data-theme=dark]]:[&_text]:fill-[#90dfd8] ${surface}`}><Art /></div>
          <div className="tw:p-[19px_22px_20px] tw:flex-1 tw:at-most-1250:p-4 tw:at-most-767:p-[18px_14px]">
            <h3 className="tw:text-[18px] tw:font-semibold tw:mb-1.5 tw:flex tw:items-center tw:justify-between tw:at-most-767:text-base">{title}<ArrowUpRight className="tw:text-[var(--ds-muted)] tw:group-hover:text-[var(--ds-primary)]" size={18} /></h3>
            <p className="tw:m-0 tw:text-[var(--ds-muted)] tw:text-sm tw:at-most-1250:text-[13px]">{description}</p>
          </div>
        </a>)}
    </div>
  </section>;
}
