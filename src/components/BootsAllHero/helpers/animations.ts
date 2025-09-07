import { type MotionNodeAnimationOptions } from 'framer-motion';
import { DELAY, DURATION } from '../constants';

export const TRANSITION: MotionNodeAnimationOptions['transition'] = {
  type: 'tween',
  ease: 'backInOut',
  duration: DURATION,
  delay: DELAY,
};
