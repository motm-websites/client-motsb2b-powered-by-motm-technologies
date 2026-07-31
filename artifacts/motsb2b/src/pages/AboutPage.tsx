import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Target, Eye, Shield, Users } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { Counter } from '@/components/ui/Counter';
import { Button } from '@/components/ui/Button';
import { useForm } from '@/components/forms/FormContext';
import { company } from '@/data/company';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const executionValues = [
  {
    icon: Target,
    name: 'Proven',
    description: 'Delivered for 140+ engineering and manufacturing companies across India with measurable pipeline outcomes.',
  },
  {
    icon: Eye,
    name: 'Transparent',
    description: 'Complete visibility into outreach activities, engagement metrics, and pipeline progress at every stage.',
  },
  {
    icon: Shield,
    name: 'Accountable',
    description: 'We measure success against booked meetings and qualified pipeline — not vanity metrics or brand impressions.',
  },
  {
    icon: Users,
    name: 'Embedded',
    description: 'We function as an internal growth engine, not an external vendor. Your goals are our goals.',
  },
];

const differentiators = [
  'Search-first commercial focus — built to capture and convert high-intent B2B buyers',
  'Industry specialization — deep focus on engineering, manufacturing, automation, and industrial sectors',
  'MOTM Technologies delivery credibility — 140+ businesses supported, 100+ team of engineers and specialists',
  'Outcome = qualified pipeline and booked meetings — not vanity metrics or brand impressions',
  'ABM-led approach targeting specific companies and decision-makers, not mass outreach',
  '360° omnichannel execution — email, calling, LinkedIn, WhatsApp, direct visits',
];

export function AboutPage() {
  const { openForm } = useForm();

  return (
    <>
      <Helmet>
        <title>About MOTSB2B | India's B2B Pipeline Generation Property</title>
        <meta
          name="description"
          content="MOTSB2B is a commercial acquisition property built to capture high-intent B2B searches and convert them into booked pipeline — powered by MOTM Technologies' execution team."
        />
        <meta property="og:title" content="About MOTSB2B" />
        <meta property="og:description" content={company.mission.positioning} />
        <link rel="canonical" href="/about" />
      </Helmet>

      {/* Page Hero */}
      <section className="py-20 bg-gradient-to-b from-background via-[#0A1628]/30 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.p variants={fadeInUp} className="text-sm font-semibold text-primary uppercase tracking-wider">
              ABOUT MOTSB2B
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold">
              India's search-first B2B pipeline generation property.
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              {company.mission.what_we_do}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission/Positioning Statement */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">What we are built to do</h2>
            <div className="prose prose-lg prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                MOTSB2B is a commercial acquisition property — built to capture high-intent B2B searches and convert them
                into booked pipeline. Every element — copy, structure, outreach — is optimized for commercial conversion.
                Powered by MOTM Technologies' execution team of 100+ engineers and specialists.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We don't sell brand awareness. We sell qualified meetings, sales-ready prospects, and structured growth.
                We function as an embedded internal growth engine, not an external vendor.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Band */}
      <section className="py-16 bg-gradient-to-b from-[#0A1628]/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8">
              <div className="text-5xl font-display font-bold text-primary mb-2 font-mono">
                <Counter end={140} suffix="+" />
              </div>
              <p className="text-muted-foreground">Businesses Supported</p>
            </Card>
            <Card className="text-center p-8">
              <div className="text-5xl font-display font-bold text-primary mb-2 font-mono">
                <Counter end={100} suffix="+" />
              </div>
              <p className="text-muted-foreground">Engineers & Specialists</p>
            </Card>
            <Card className="text-center p-8">
              <div className="text-5xl font-display font-bold text-primary mb-2 font-mono">
                <Counter end={360} suffix="°" />
              </div>
              <p className="text-muted-foreground">Outreach Coverage</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Differentiators Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What sets us apart" align="left" />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {differentiators.map((item, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">{item}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Execution Values */}
      <section className="py-20 bg-gradient-to-b from-background to-[#0A1628]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="HOW WE OPERATE" title="Proven. Transparent. Accountable. Embedded." />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {executionValues.map((value, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="text-center h-full">
                  <value.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-display font-bold mb-2">{value.name}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Approach Steps (Simplified) */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our approach" align="left" />
          <div className="space-y-6">
            {company.approach.steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground font-display font-bold flex items-center justify-center flex-shrink-0">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold mb-1">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 bg-gradient-to-b from-[#0A1628]/30 to-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold">Ready to build predictable pipeline?</h2>
            <Button onClick={() => openForm()} size="lg">
              Book Consultation
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
