import type { Transition } from 'motion/react';

export const TOSS_SPRING: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 28,
  mass: 0.72,
};

export const TOSS_BUTTON_SPRING: Transition = {
  type: 'spring',
  stiffness: 520,
  damping: 26,
  mass: 0.62,
};

export const TOSS_CARD_HOVER = { y: -4 };
export const TOSS_CARD_TAP = { scale: 0.975, y: 0 };
export const TOSS_BUTTON_TAP = { scale: 0.96 };
