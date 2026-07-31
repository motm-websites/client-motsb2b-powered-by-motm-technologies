import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { coreServices } from '@/data/services';
import { staggerContainer, fadeInUp } from '@/lib/animations';

export function ServicesSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-[#0A1628]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="CORE SERVICES"
          title="From first contact to qualified meeting — end to end."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {coreServices.map((service, index) => (
            <motion.div key={service.id} variants={fadeInUp}>
              <Card className="h-full flex flex-col">
                <service.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-display font-bold mb-3">{service.name}</h3>
                <p className="text-muted-foreground mb-4 flex-1">{service.short_description}</p>
                <Link
                  href="/services"
                  className="inline-flex items-center text-primary text-sm font-medium hover:gap-2 transition-all group"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
