import { motion } from 'framer-motion';
import { Building2, Users, Globe } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useForm } from '@/components/forms/FormContext';
import { company } from '@/data/company';
import { images } from '@/data/images';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export function HeroSection() {
  const { openForm } = useForm();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden blueprint-grid">
      {/* Background Media Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src={images.heroPoster}
          alt="Industrial manufacturing facility"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/60 to-background/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Headline Pattern */}
          <motion.div variants={fadeInUp} className="space-y-3">
            <p className="text-lg md:text-xl text-muted-foreground font-medium">
              Most B2B companies have potential.
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight">
              Few build{' '}
              <span className="text-gradient">predictable pipeline</span>.
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            {company.mission.what_we_do}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button onClick={() => openForm('Lead Generation')} size="lg">
              Get Lead Generation Plan
            </Button>
            <Button onClick={() => openForm()} variant="outline" size="lg">
              Request Pipeline Audit
            </Button>
          </motion.div>

          {/* Floating Stat Chips */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap items-center justify-center gap-4 pt-8"
          >
            <Badge variant="orange" className="px-4 py-2">
              <Building2 className="w-4 h-4 mr-2" />
              {company.stats.businesses_supported} Businesses
            </Badge>
            <Badge variant="orange" className="px-4 py-2">
              <Users className="w-4 h-4 mr-2" />
              {company.stats.team_size} Specialists
            </Badge>
            <Badge variant="orange" className="px-4 py-2">
              <Globe className="w-4 h-4 mr-2" />
              {company.stats.outreach_coverage} Outreach
            </Badge>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-5" />
    </section>
  );
}
