import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useForm } from '@/components/forms/FormContext';
import { coreServices, supportingServices } from '@/data/services';
import { images } from '@/data/images';
import { staggerContainer, fadeInUp, slideInLeft, slideInRight } from '@/lib/animations';

export function ServicesPage() {
  const { openForm } = useForm();

  return (
    <>
      <Helmet>
        <title>B2B Pipeline Generation Services | MOTSB2B</title>
        <meta
          name="description"
          content="Comprehensive B2B pipeline generation services — Lead Generation, ABM, Appointment Setting, Demand Generation, SDR Outsourcing, and Sales Outsourcing for engineering and manufacturing companies."
        />
        <link rel="canonical" href="/services" />
      </Helmet>

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-background via-[#0A1628]/30 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
            <motion.p variants={fadeInUp} className="text-sm font-semibold text-primary uppercase tracking-wider">
              COMPREHENSIVE SERVICES
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold">
              B2B Pipeline Generation Services
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              From lead generation to booked meetings — every service delivers qualified pipeline.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="space-y-0">
        {coreServices.map((service, index) => (
          <section
            key={service.id}
            className={index % 2 === 0 ? 'py-20' : 'py-20 bg-gradient-to-b from-[#0A1628]/20 to-transparent'}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Image */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-100px' }}
                  variants={index % 2 === 0 ? slideInLeft : slideInRight}
                  className={index % 2 === 1 ? 'lg:order-2' : ''}
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border border-primary/20">
                    <img
                      src={images[service.image as keyof typeof images]}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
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
                  <Badge variant="orange" className="mb-4">
                    {service.name}
                  </Badge>
                  <service.icon className="w-12 h-12 text-primary mb-4" />
                  <h2 className="text-3xl font-display font-bold mb-4">{service.name}</h2>
                  <p className="text-lg text-muted-foreground mb-6">{service.full_description}</p>

                  {/* What's Included */}
                  <div className="mb-6">
                    <h3 className="text-lg font-display font-semibold mb-3">What's Included</h3>
                    <ul className="space-y-2">
                      {service.what_included.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground">
                          <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Who It's For */}
                  <div className="mb-6">
                    <h3 className="text-lg font-display font-semibold mb-3">Who It's For</h3>
                    <ul className="space-y-2">
                      {service.who_for.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button onClick={() => openForm(service.name)}>Get Started</Button>
                </motion.div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Supporting Services Band */}
      <section className="py-20 bg-gradient-to-b from-[#0A1628]/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="ADDITIONAL CAPABILITIES" title="Supporting Services" />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {supportingServices.map((service, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="text-center p-4">
                  <p className="text-sm font-medium">{service}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Find the right service for your pipeline goals
            </h2>
            <Button onClick={() => openForm()} size="lg">
              Book Consultation
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
