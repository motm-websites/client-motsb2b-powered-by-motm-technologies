import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useForm } from '@/components/forms/FormContext';
import { caseStudies, capabilities } from '@/data/projects';
import { images } from '@/data/images';
import { staggerContainer, fadeInUp } from '@/lib/animations';

export function ProjectsPage() {
  const { openForm } = useForm();

  return (
    <>
      <Helmet>
        <title>Case Studies & Projects | MOTSB2B Success Stories</title>
        <meta
          name="description"
          content="Real outcomes from 140+ engineering and manufacturing companies. See how MOTSB2B delivers qualified pipeline through proven B2B lead generation and ABM strategies."
        />
        <link rel="canonical" href="/projects" />
      </Helmet>

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-background via-[#0A1628]/30 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
            <motion.p variants={fadeInUp} className="text-sm font-semibold text-primary uppercase tracking-wider">
              PROVEN EXECUTION
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold">
              Proven execution. Real outcomes.
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              140+ engineering and manufacturing companies have used MOTSB2B to build structured, predictable pipeline.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Case Study Sections */}
      <div className="space-y-0">
        {caseStudies.map((caseStudy, index) => (
          <section
            key={caseStudy.id}
            className={index % 2 === 0 ? 'py-20' : 'py-20 bg-gradient-to-b from-[#0A1628]/20 to-transparent'}
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: 0.1 }}
                className="space-y-6"
              >
                <div>
                  <Badge variant="orange" className="mb-3">
                    {caseStudy.tag}
                  </Badge>
                  <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-2">
                    {caseStudy.eyebrow}
                  </p>
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">{caseStudy.title}</h2>
                  <p className="text-xl text-muted-foreground">{caseStudy.client_sector}</p>
                </div>

                {/* Case study image */}
                <div className="aspect-[16/6] rounded-xl overflow-hidden border border-primary/20">
                  <img
                    src={images[caseStudy.image as keyof typeof images]}
                    alt={caseStudy.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-6">
                    <h3 className="text-sm font-display font-semibold text-destructive uppercase tracking-wider mb-2">
                      Challenge
                    </h3>
                    <p className="text-muted-foreground">{caseStudy.challenge}</p>
                  </div>

                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                    <h3 className="text-sm font-display font-semibold text-primary uppercase tracking-wider mb-2">
                      Approach
                    </h3>
                    <p className="text-muted-foreground">{caseStudy.approach}</p>
                  </div>

                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                    <h3 className="text-sm font-display font-semibold text-primary uppercase tracking-wider mb-2">
                      Outcome
                    </h3>
                    <p className="text-muted-foreground">{caseStudy.outcome}</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground italic">{caseStudy.note}</p>
              </motion.div>
            </div>
          </section>
        ))}
      </div>

      {/* Capabilities Band */}
      <section className="py-20 bg-gradient-to-b from-[#0A1628]/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our delivery backbone — 100+ engineers and specialists across B2B lead generation, industrial sales, and industrial marketing."
            align="center"
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex flex-wrap justify-center gap-4"
          >
            {capabilities.map((capability, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Badge variant="orange" className="px-4 py-2 text-sm">
                  {capability}
                </Badge>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold">Ready to build your pipeline story?</h2>
            <Button onClick={() => openForm()} size="lg">
              Book Consultation
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
