import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useForm } from '@/components/forms/FormContext';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export function ClosingCTASection() {
  const { openForm } = useForm();

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Rich accent background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-[#0A1628] to-primary/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-8"
        >
          {/* Urgency strip */}
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/30"
          >
            <span className="w-2 h-2 rounded-full bg-destructive animate-pulse-dot" />
            <span className="text-sm text-destructive font-medium">
              Limited consultation slots available this month
            </span>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Stop losing deals to competitors who respond faster.
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Book a free strategy consultation. Get a pipeline audit specific to your industry and sales goals.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button onClick={() => openForm('Lead Generation')} size="lg">
              Get Lead Generation Plan
            </Button>
            <Button onClick={() => openForm()} variant="outline" size="lg">
              Book Free Strategy Session
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
