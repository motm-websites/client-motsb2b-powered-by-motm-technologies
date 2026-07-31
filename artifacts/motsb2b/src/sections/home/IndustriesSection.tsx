import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { industries } from '@/data/industries';
import { staggerContainer, fadeInUp } from '@/lib/animations';

// Show first 6 industries on home page
const featuredIndustries = industries.slice(0, 6);

export function IndustriesSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="INDUSTRIES SERVED"
          title="Specialized execution for complex industrial B2B markets."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8"
        >
          {featuredIndustries.map((industry, index) => (
            <motion.div key={industry.id} variants={fadeInUp}>
              <Card className="h-full">
                <industry.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-lg font-display font-bold mb-2">{industry.name}</h3>
                <p className="text-sm text-muted-foreground">{industry.short_description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href="/industries"
            className="inline-flex items-center text-primary font-medium hover:gap-2 transition-all group"
          >
            View All Industries
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
