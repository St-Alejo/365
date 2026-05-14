'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';

type Direction = 'left' | 'right' | 'up' | 'down';
type Props = HTMLMotionProps<'div'> & {
  direction?: Direction;
  delay?: number;
  duration?: number;
};

const DIRS: Record<Direction, { x?: number; y?: number }> = {
  left: { x: -40 },
  right: { x: 40 },
  up: { y: 40 },
  down: { y: -40 },
};

export function SlideIn({ direction = 'up', delay = 0, duration = 0.5, children, ...props }: Props) {
  const initial = { opacity: 0, ...DIRS[direction] };
  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration, delay, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
