import React from 'react';

export function Logo({ compact = false, mode = 'light' }) {
  // The original square PNG contains the retired English name. Show its
  // complete symbol at its original aspect ratio alongside live type.
  return <span className="ds-logo tw:flex tw:items-center tw:gap-[9px] tw:text-[var(--ds-ink)]">
    <span className="tw:block tw:relative tw:overflow-hidden tw:w-14 tw:h-7 tw:at-most-767:w-11 tw:at-most-767:h-[22px]">
      <img className="ds-logo-image tw:absolute tw:w-[160%] tw:max-w-none tw:top-[-93.4%] tw:left-0" src={mode === 'dark' ? './白色.png' : './原色.png'} alt="" />
    </span>
    <span className="tw:text-[21px] tw:font-bold tw:tracking-[-.045em] tw:leading-none tw:at-most-767:text-lg">whzhuke</span>
    {!compact && <span className="tw:[border-left:1px_solid_var(--ds-border)] tw:pl-4 tw:ml-2 tw:text-[15px] tw:leading-5 tw:font-semibold tw:at-most-1023:hidden">设计系统</span>}
  </span>;
}
