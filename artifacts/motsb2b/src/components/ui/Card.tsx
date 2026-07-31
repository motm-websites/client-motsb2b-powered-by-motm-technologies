import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = true, children, ...props }, ref) => {
    const Component = hover ? motion.div : 'div';
    const motionProps = hover ? {
      whileHover: { y: -4 },
      transition: { duration: 0.2 }
    } : {};

    return (
      <Component
        ref={ref}
        className={cn(
          'bg-white/[0.04] border border-primary/[0.12] rounded-xl p-6 backdrop-blur-sm',
          hover && 'hover:border-primary/30 transition-colors',
          className
        )}
        {...motionProps}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Card.displayName = 'Card';
