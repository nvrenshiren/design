/**
 * Product-level motion recipes shared by the whzhuke preview and Tailwind
 * plugin. Keep these small, purposeful transitions separate from the
 * experimental transition gallery.
 */
export const whzhukeMotionKeyframes = {
  'whzhuke-page-enter': {
    from: { opacity: '0', transform: 'translateY(8px)' },
    to: { opacity: '1', transform: 'translateY(0)' },
  },
  'whzhuke-dialog-content-enter': {
    from: { opacity: '0', transform: 'translateY(8px) scale(.99)' },
    to: { opacity: '1', transform: 'translateY(0) scale(1)' },
  },
  'whzhuke-option-enter': {
    from: { opacity: '0', transform: 'translateY(-3px)' },
    to: { opacity: '1', transform: 'translateY(0)' },
  },
};

const motionSelectors = [
  '.whzhuke-motion-page',
  '.whzhuke-motion-dialog-content',
  '.whzhuke-motion-menu-item',
  '.whzhuke-motion-select-option',
].join(', ');

export const whzhukeMotionBase = {
  ...Object.fromEntries(Object.entries(whzhukeMotionKeyframes).map(([name, frames]) => [`@keyframes ${name}`, frames])),
  '.whzhuke-motion-page': {
    animation: 'whzhuke-page-enter 240ms cubic-bezier(.16, 1, .3, 1) backwards',
  },
  '.whzhuke-motion-dialog-content': {
    animation: 'whzhuke-dialog-content-enter 220ms cubic-bezier(.16, 1, .3, 1) backwards',
  },
  '.whzhuke-motion-menu-item, .whzhuke-motion-select-option': {
    animation: 'whzhuke-option-enter 180ms cubic-bezier(.16, 1, .3, 1) var(--whzhuke-motion-delay, 0ms) backwards',
  },
  '.whzhuke-motion-card': {
    transition: 'transform var(--ant-token-motion-duration-mid, 200ms) var(--ant-token-motion-ease-out, cubic-bezier(.215, .61, .355, 1)), box-shadow var(--ant-token-motion-duration-mid, 200ms) var(--ant-token-motion-ease-out, cubic-bezier(.215, .61, .355, 1)), border-color var(--ant-token-motion-duration-mid, 200ms) var(--ant-token-motion-ease-out, cubic-bezier(.215, .61, .355, 1))',
  },
  '.whzhuke-motion-card:hover, .whzhuke-motion-card:focus-within': {
    transform: 'translateY(-3px)',
    boxShadow: 'var(--ant-token-box-shadow-secondary)',
    borderColor: 'var(--ant-token-color-primary-border)',
  },
  '.whzhuke-motion-card:active': {
    transform: 'translateY(-1px)',
  },
  '@media (prefers-reduced-motion: reduce)': {
    [motionSelectors]: { animation: 'none !important' },
    '.whzhuke-motion-card': { transition: 'none !important', transform: 'none !important' },
  },
  '[data-motion="reduced"]': {
    [motionSelectors]: { animation: 'none !important' },
    '.whzhuke-motion-card, .whzhuke-motion-card:hover, .whzhuke-motion-card:focus-within, .whzhuke-motion-card:active': {
      transition: 'none !important',
      transform: 'none !important',
    },
  },
};
