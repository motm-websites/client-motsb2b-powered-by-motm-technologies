import { motion } from 'framer-motion';
import { Building2, Users, Radio } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Counter } from '@/components/ui/Counter';
import { company } from '@/data/company';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const stats = [
  {
    icon: Building2,
    value: 140,
    suffix: '+',
    label: 'Engineering & Manufacturing Companies Served',
  },
  {
    icon: Users,
    value: 100,
    suffix: '+',
    label: 'Engineers & Specialists',
  },
  {
    icon: Radio,
    value: 360,
    suffix: '°',
    label: 'Outreach Coverage Across All Channels',
  },
];

export function TrustSignalsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-[#0A1628]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className="text-center p-8 border-t-2 border-t-primary">
                <stat.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-5xl font-display font-bold text-foreground mb-3 font-mono">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-muted-foreground">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
