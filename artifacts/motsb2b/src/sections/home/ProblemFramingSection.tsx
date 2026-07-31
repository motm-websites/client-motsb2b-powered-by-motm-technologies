import { motion } from 'framer-motion';
import { TrendingDown, UserX, Target, Eye, BarChart3 } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const painPoints = [
  {
    icon: TrendingDown,
    title: 'No Consistent Lead Generation',
  },
  {
    icon: UserX,
    title: 'Weak Follow-Ups Killing Opportunities',
  },
  {
    icon: Target,
    title: 'Wrong Targeting — Wrong Companies, Wrong Decision-Makers',
  },
  {
    icon: Eye,
    title: `Poor Market Visibility — Right Customers Can't Find You`,
  },
  {
    icon: BarChart3,
    title: 'No Structured Sales Approach',
  },
];

export function ProblemFramingSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="THE GROWTH GAP"
          title="Many businesses have potential. Few build predictable growth."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {painPoints.map((point, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className="h-full">
                <point.icon className="w-10 h-10 text-destructive mb-4" />
                <h3 className="text-lg font-display font-semibold">{point.title}</h3>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <p className="text-xl text-primary font-display font-semibold">
            MOTSB2B closes this gap — from scattered outreach to structured pipeline.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
