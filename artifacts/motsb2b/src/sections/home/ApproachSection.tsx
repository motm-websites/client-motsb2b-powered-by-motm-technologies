import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { company } from '@/data/company';
import { fadeInUp } from '@/lib/animations';

export function ApproachSection() {
  const lineRef = useRef<SVGPathElement>(null);
  const isInView = useInView(lineRef, { once: true, margin: '-100px' });

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="HOW WE WORK"
          title="A structured process. A predictable outcome."
        />

        {/* Desktop: Horizontal Timeline */}
        <div className="hidden md:block relative">
          {/* Connecting Line */}
          <svg className="absolute top-16 left-0 w-full h-1" preserveAspectRatio="none" viewBox="0 0 1000 1" style={{ zIndex: 0 }}>
            <motion.path
              ref={lineRef}
              d="M 0 0.5 L 1000 0.5"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              fill="none"
              strokeDasharray="1000"
              strokeDashoffset="1000"
              animate={isInView ? { strokeDashoffset: 0 } : {}}
              transition={{ duration: 2, ease: 'easeOut' }}
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="grid grid-cols-4 gap-8 relative z-10">
            {company.approach.steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground font-display font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-display font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: Stacked */}
        <div className="md:hidden space-y-8">
          {company.approach.steps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground font-display font-bold text-2xl flex items-center justify-center flex-shrink-0">
                {step.number}
              </div>
              <div>
                <h3 className="text-lg font-display font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
