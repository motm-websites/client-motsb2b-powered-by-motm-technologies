import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { caseStudies } from '@/data/projects';
import { images } from '@/data/images';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export function ProofSection() {
  const [featured, ...others] = caseStudies;

  return (
    <section className="py-20 bg-gradient-to-b from-background to-[#0A1628]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="PROOF"
          title="140+ engineering and manufacturing companies. Real outcomes."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
        >
          {/* Featured Large Card */}
          <motion.div variants={fadeInUp} className="lg:row-span-2">
            <Card className="h-full flex flex-col group cursor-pointer !p-0 overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img
                  src={images[featured.image as keyof typeof images]}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <Badge variant="orange" className="self-start mb-3">
                  {featured.tag}
                </Badge>
                <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-2">
                  {featured.eyebrow}
                </p>
                <h3 className="text-2xl font-display font-bold mb-3">{featured.title}</h3>
                <p className="text-muted-foreground mb-2 flex-1">{featured.outcome}</p>
                <p className="text-xs text-muted-foreground italic">{featured.note}</p>
              </div>
            </Card>
          </motion.div>

          {/* Two Smaller Cards */}
          {others.map((caseStudy) => (
            <motion.div key={caseStudy.id} variants={fadeInUp}>
              <Card className="h-full flex flex-col group cursor-pointer !p-0 overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={images[caseStudy.image as keyof typeof images]}
                    alt={caseStudy.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <Badge variant="orange" className="self-start mb-3">
                    {caseStudy.tag}
                  </Badge>
                  <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-2">
                    {caseStudy.eyebrow}
                  </p>
                  <h3 className="text-xl font-display font-bold mb-3">{caseStudy.title}</h3>
                  <p className="text-sm text-muted-foreground flex-1">{caseStudy.outcome}</p>
                </div>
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
            href="/projects"
            className="inline-flex items-center text-primary font-medium hover:gap-2 transition-all group"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
