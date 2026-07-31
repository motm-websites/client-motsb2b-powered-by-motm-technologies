import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';

interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading = forwardRef<HTMLDivElement, SectionHeadingProps>(
  ({ className, eyebrow, title, subtitle, align = 'center', ...props }, ref) => {
    const alignClass = align === 'center' ? 'text-center' : 'text-left';

    return (
      <motion.div
        ref={ref}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeInUp}
        className={cn('mb-12', alignClass, className)}
        {...props}
      >
        {eyebrow && (
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            {eyebrow}
          </p>
        )}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
          {title}
        </h2>
        {subtitle && (
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </motion.div>
    );
  }
);

SectionHeading.displayName = 'SectionHeading';
