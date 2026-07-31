import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ChevronRight, ChevronLeft } from 'lucide-react';
import { useForm as useFormContext } from './FormContext';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const enquiryTypes = [
  'Lead Generation',
  'ABM / Account-Based Marketing',
  'Appointment Setting',
  'Demand Generation',
  'SDR Outsourcing',
  'Sales Outsourcing',
  'General Enquiry',
];

const industries = [
  'Manufacturing',
  'Engineering',
  'Automation',
  'Packaging',
  'Electrical',
  'Industrial Equipment',
  'Renewable Energy',
  'B2B Software',
  'Other',
];

const companySizes = [
  { value: 'startup', label: 'Startup (1–50)' },
  { value: 'growth', label: 'Growth (51–200)' },
  { value: 'midmarket', label: 'Mid-Market (201–1000)' },
  { value: 'enterprise', label: 'Enterprise (1000+)' },
];

export function PopupForm() {
  const { isOpen, closeForm, preselectedService } = useFormContext();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    enquiryType: preselectedService || '',
    industry: '',
    companySize: '',
    name: '',
    company: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, enquiryType: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep(1);
        setFormData({
          enquiryType: '',
          industry: '',
          companySize: '',
          name: '',
          company: '',
          phone: '',
          email: '',
          message: '',
        });
        setIsSuccess(false);
        setErrors({});
      }, 300);
    }
  }, [isOpen]);

  const validateStep3 = () => {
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

  const handleSubmit = async () => {
    if (!validateStep3()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const nextStep = () => {
    if (step === 1 && !formData.enquiryType) return;
    if (step === 2 && (!formData.industry || !formData.companySize)) return;
    setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={closeForm}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[rgba(8,20,40,0.95)] backdrop-blur-xl rounded-xl border border-primary/30 shadow-2xl shadow-primary/10 max-h-[90vh] overflow-y-auto"
          >
            {/* Header with urgency if preselected */}
            {preselectedService && step === 1 && (
              <div className="bg-primary/10 border-b border-primary/20 px-6 py-3">
                <p className="text-sm text-primary font-medium">Free Audit — Limited Slots Available</p>
              </div>
            )}

            {/* Close button */}
            <button
              onClick={closeForm}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>

            <div className="p-8">
              {/* Progress indicator */}
              <div className="flex items-center justify-center gap-2 mb-8">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={cn(
                      'h-1 rounded-full transition-all duration-300',
                      s === step ? 'w-12 bg-primary' : 'w-8 bg-muted',
                      s < step && 'bg-primary/50'
                    )}
                  />
                ))}
              </div>

              {/* Step 1: Enquiry Type */}
              {step === 1 && !isSuccess && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-2xl font-display font-bold mb-2">What brings you here?</h3>
                  <p className="text-muted-foreground mb-6">Select the service you're interested in</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {enquiryTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => setFormData({ ...formData, enquiryType: type })}
                        className={cn(
                          'p-4 rounded-lg border-2 text-left transition-all',
                          formData.enquiryType === type
                            ? 'border-primary bg-primary/10 text-foreground'
                            : 'border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
                        )}
                      >
                        <span className="text-sm font-medium">{type}</span>
                      </button>
                    ))}
                  </div>

                  <Button
                    onClick={nextStep}
                    disabled={!formData.enquiryType}
                    className="w-full"
                  >
                    Continue <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              )}

              {/* Step 2: Industry & Company Size */}
              {step === 2 && !isSuccess && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-2xl font-display font-bold mb-2">Tell us about your business</h3>
                  <p className="text-muted-foreground mb-6">This helps us understand your needs better</p>
                  
                  <div className="space-y-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium mb-3">Industry</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {industries.map((ind) => (
                          <button
                            key={ind}
                            onClick={() => setFormData({ ...formData, industry: ind })}
                            className={cn(
                              'p-3 rounded-lg border text-sm transition-all',
                              formData.industry === ind
                                ? 'border-primary bg-primary/10 text-foreground'
                                : 'border-border hover:border-primary/50 text-muted-foreground'
                            )}
                          >
                            {ind}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-3">Company Size</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {companySizes.map((size) => (
                          <button
                            key={size.value}
                            onClick={() => setFormData({ ...formData, companySize: size.value })}
                            className={cn(
                              'p-3 rounded-lg border text-left text-sm transition-all',
                              formData.companySize === size.value
                                ? 'border-primary bg-primary/10 text-foreground'
                                : 'border-border hover:border-primary/50 text-muted-foreground'
                            )}
                          >
                            {size.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button onClick={prevStep} variant="ghost" className="flex-1">
                      <ChevronLeft className="w-4 h-4 mr-2" /> Back
                    </Button>
                    <Button
                      onClick={nextStep}
                      disabled={!formData.industry || !formData.companySize}
                      className="flex-1"
                    >
                      Continue <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Contact Details */}
              {step === 3 && !isSuccess && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-2xl font-display font-bold mb-2">How can we reach you?</h3>
                  <p className="text-muted-foreground mb-6">We'll contact you within 24 hours</p>
                  
                  <div className="space-y-4 mb-6">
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
                      <label className="block text-sm font-medium mb-2">Message (Optional)</label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                        rows={3}
                        placeholder="Tell us about your pipeline goals..."
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button onClick={prevStep} variant="ghost" className="flex-1">
                      <ChevronLeft className="w-4 h-4 mr-2" /> Back
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="flex-1"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Success State */}
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-2">Thank you for your enquiry</h3>
                  <p className="text-muted-foreground mb-6">
                    We'll contact you within 24 hours to discuss your pipeline goals.
                  </p>
                  <Button onClick={closeForm} variant="outline">
                    Close
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
