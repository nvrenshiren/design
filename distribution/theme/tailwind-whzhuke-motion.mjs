import plugin from 'tailwindcss/plugin';
import { whzhukeMotionBase } from './whzhuke-motion.mjs';

export default plugin(({ addBase }) => addBase(whzhukeMotionBase));
