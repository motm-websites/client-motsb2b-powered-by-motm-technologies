import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useForm } from '@/components/forms/FormContext';
import { industries } from '@/data/industries';
import { images } from '@/data/images';
import { staggerContainer, fadeInUp } from '@/lib/animations';

export function IndustriesPage() {
  const { openForm } = useForm();

  return (
    <>
      <Helmet>
        <title>Industries We Serve | B2B Pipeline Generation for Manufacturing & Engineering</title>
        <meta
          name="description"
          content="Specialized B2B pipeline generation for manufacturing, engineering, automation, packaging, electrical, industrial equipment, renewable energy, and B2B software companies in India."
        />
        <link rel="canonical" href="/industries" />
      </Helmet>

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-background via-[#0A1628]/30 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
            <motion.p variants={fadeInUp} className="text-sm font-semibold text-primary uppercase tracking-wider">
              INDUSTRIES SERVED
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold">
              B2B Pipeline Generation for Industrial and Engineering Markets
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              We specialize in the complex, relationship-driven B2B markets where engineering expertise and sales
              precision both matter.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Industry Sections */}
      <div className="space-y-0">
        {industries.map((industry, index) => {
          const imgSrc = images[industry.image as keyof typeof images];
          const hasImage = !!imgSrc;

          return (
            <section
              key={industry.id}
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
                  <div className="flex items-center gap-4">
                    <industry.icon className="w-12 h-12 text-primary flex-shrink-0" />
                    <div>
                      <Badge variant="orange" className="mb-2">
                        {industry.name}
                      </Badge>
                      <h2 className="text-3xl font-display font-bold">{industry.name}</h2>
                    </div>
                  </div>

                  {/* Industry image — shown only for industries with a real downloaded image */}
                  {hasImage && (
                    <div className="aspect-[16/6] rounded-xl overflow-hidden border border-primary/20">
                      <img
                        src={imgSrc}
                        alt={industry.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-display font-semibold text-destructive mb-2">The Challenge</h3>
                      <p className="text-muted-foreground">{industry.pain}</p>
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-semibold text-primary mb-2">Our Solution</h3>
                      <p className="text-muted-foreground">{industry.solution}</p>
                    </div>
                  </div>

                  <p className="text-lg text-muted-foreground leading-relaxed">{industry.full_description}</p>

                  <Button onClick={() => openForm()} variant="outline">
                    Get Started for {industry.name}
                  </Button>
                </motion.div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
