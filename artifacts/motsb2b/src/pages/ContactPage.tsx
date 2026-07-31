import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { company } from '@/data/company';
import { coreServices } from '@/data/services';
import { industries } from '@/data/industries';
import { staggerContainer, fadeInUp } from '@/lib/animations';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    industry: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.company.trim()) newErrors.company = 'Company is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <>
      <Helmet>
        <title>Contact MOTSB2B | Get B2B Pipeline Audit</title>
        <meta
          name="description"
          content="Book a consultation, request a pipeline audit, or get in touch with MOTSB2B. We respond within 24 business hours."
        />
        <link rel="canonical" href="/contact" />
      </Helmet>

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-background via-[#0A1628]/30 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
            <motion.p variants={fadeInUp} className="text-sm font-semibold text-primary uppercase tracking-wider">
              GET IN TOUCH
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold">
              Get in touch. Build your pipeline.
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              Book a consultation, request a pipeline audit, or ask us how MOTSB2B can work for your business.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Address & Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <Card className="p-8">
                <MapPin className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-display font-bold mb-4">Office Location</h3>
                <address className="not-italic text-muted-foreground space-y-1">
                  <p>{company.contact.address.line1}</p>
                  <p>{company.contact.address.line2}</p>
                  <p>{company.contact.address.line3}</p>
                  <p>
                    {company.contact.address.city}, {company.contact.address.state}
                  </p>
                  <p>{company.contact.address.pin}</p>
                  <p className="font-semibold mt-3">{company.contact.address.country}</p>
                </address>
              </Card>

              <Card className="p-8">
                <h3 className="text-xl font-display font-bold mb-4">Enquiry Types</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {coreServices.map((service) => (
                    <Badge key={service.id} variant="orange">
                      {service.name}
                    </Badge>
                  ))}
                  <Badge variant="orange">General Enquiry</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  For enquiries, use the form or book a consultation. We respond within {company.contact.response_time}.
                </p>
              </Card>

              {/* Map Placeholder */}
              <div className="aspect-video rounded-xl border border-border bg-gradient-to-br from-[#0A1628] to-[#0D1F35] flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-primary/20 mx-auto mb-2" />
                  <p className="text-muted-foreground text-sm">
                    {company.contact.address.city}, {company.contact.address.state}, {company.contact.address.country}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {!isSuccess ? (
                <Card className="p-8">
                  <h3 className="text-2xl font-display font-bold mb-6">Send Enquiry</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                        placeholder="Your name"
                      />
                      {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Company *</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                        placeholder="Company name"
                      />
                      {errors.company && <p className="text-destructive text-sm mt-1">{errors.company}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Phone *</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                        placeholder="+91 "
                      />
                      {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Email *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                        placeholder="you@company.com"
                      />
                      {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Industry</label>
                      <select
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      >
                        <option value="">Select industry</option>
                        {industries.map((ind) => (
                          <option key={ind.id} value={ind.id}>
                            {ind.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Service Interest</label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      >
                        <option value="">Select service</option>
                        {coreServices.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Message</label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                        rows={4}
                        placeholder="Tell us about your pipeline goals..."
                      />
                    </div>

                    <Button type="submit" disabled={isSubmitting} className="w-full">
                      {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                    </Button>
                  </form>
                </Card>
              ) : (
                <Card className="p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-2">Thank you for your enquiry</h3>
                  <p className="text-muted-foreground">
                    We'll contact you within {company.contact.response_time} to discuss your pipeline goals.
                  </p>
                </Card>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
