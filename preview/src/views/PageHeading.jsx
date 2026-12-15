import React from 'react';
import { foundations } from './BrandArtwork.jsx';

export function PageHeading({ title, description, children }) {
  const Art = foundations.find(item => item.title === title)?.art;
  return <header className="ds-page-heading tw:flex tw:items-center tw:justify-between tw:gap-6 tw:mb-8 tw:at-most-767:mb-6 tw:at-most-767:flex-wrap tw:at-most-767:gap-3">
    <div>
      <h1 className="tw:[font-size:var(--ant-token-font-size-heading1)] tw:font-semibold tw:leading-[1.23] tw:mb-3 tw:tracking-[-.025em] tw:at-most-767:text-[30px]">{title}</h1>
      <p className="tw:text-[var(--ds-muted)] tw:max-w-[44em] tw:text-[15px] tw:leading-[1.8] tw:m-0 tw:at-most-767:text-sm">{description}</p>
    </div>
    {Art && <div aria-hidden="true" className="tw:w-[22%] tw:shrink-0 tw:[&_svg]:w-full tw:at-most-767:hidden tw:in-[[data-theme=dark]]:[&_circle]:mix-blend-screen tw:in-[[data-theme=dark]]:[&_text]:fill-[#90dfd8]"><Art /></div>}
    {children}
  </header>;
}
