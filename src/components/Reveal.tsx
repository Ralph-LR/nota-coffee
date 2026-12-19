import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  yOffset?: number;
}

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  yOffset = 26,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.72,
        delay: delayMs / 1000,
        ease: APPLE_EASE,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
