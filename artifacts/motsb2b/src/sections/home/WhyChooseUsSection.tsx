import { motion } from 'framer-motion';
import { Target, TrendingUp, Shield } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ImageFallback } from '@/components/ui/ImageFallback';
import { slideInLeft, slideInRight, staggerContainer } from '@/lib/animations';

const differentiators = [
  {
    icon: Target,
    title: 'Industry Specialization',
    description: `Deep focus on engineering, manufacturing, automation, and industrial sectors. We speak your industry's language.`,
  },
  {
    icon: TrendingUp,
    title: 'Outcome-First Execution',
    description: 'Qualified pipeline and booked meetings — not vanity metrics or brand impressions. Every engagement measured against real revenue.',
  },
  {
    icon: Shield,
    title: 'Embedded Growth Engine',
    description: 'We function as an internal growth engine, not an external vendor. Proven, transparent, and accountable.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0A1628]/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="WHY TEAMS PICK MOTSB2B"
          title=""
        />

        {/* Manifesto Headline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight max-w-4xl mx-auto">
            Powered by MOTM Technologies —{' '}
            <span className="text-primary">built for commercial outcomes</span>. Delivering{' '}
            <span className="text-primary">qualified meetings and structured pipeline</span>.
          </h2>
        </motion.div>

        {/* Alternating Feature Rows */}
        <div className="space-y-20">
          {differentiators.map((feature, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={index % 2 === 0 ? slideInLeft : slideInRight}
                className={index % 2 === 1 ? 'lg:order-2' : ''}
              >
                <div className="aspect-video rounded-xl overflow-hidden border border-primary/20">
                  <ImageFallback icon={feature.icon} />
                </div>
              </motion.div>

              {/* Content */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={index % 2 === 0 ? slideInRight : slideInLeft}
                className={index % 2 === 1 ? 'lg:order-1' : ''}
              >
                <feature.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">{feature.title}</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
