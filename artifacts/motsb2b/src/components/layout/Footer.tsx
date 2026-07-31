import { Link } from 'wouter';
import { Button } from '@/components/ui/Button';
import { useForm } from '@/components/forms/FormContext';
import { company } from '@/data/company';
import { coreServices } from '@/data/services';
import { images } from '@/data/images';

export function Footer() {
  const { openForm } = useForm();

  return (
    <footer className="bg-[#f4f4f1] border-t border-border">
      {/* OG Brand Banner */}
      <div className="relative overflow-hidden h-32 border-b border-border">
        <img
          src={images.ogImage}
          alt="MOTSB2B — India's search-first B2B pipeline generation property"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f4f4f1]/80 via-transparent to-[#f4f4f1]/80" />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-sm font-display font-semibold text-primary/80 uppercase tracking-widest">
            India's search-first B2B pipeline generation property
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-1 font-display font-bold text-xl mb-3">
              MOTSB2B<span className="text-primary text-2xl leading-none">●</span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              Powered by {company.brand.poweredBy}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {company.mission.positioning.split('—')[0]}
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-display font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {coreServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-display font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <address className="text-sm text-muted-foreground not-italic space-y-1 mb-4">
              <p>{company.contact.address.line1}</p>
              <p>{company.contact.address.line2}</p>
              <p>{company.contact.address.line3}</p>
              <p>{company.contact.address.city}, {company.contact.address.state}</p>
              <p>{company.contact.address.pin}</p>
              <p className="font-medium mt-2">{company.contact.address.country}</p>
            </address>
            <Button onClick={() => openForm()} variant="outline" size="sm" className="w-full">
              Request Pipeline Audit
            </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground text-center">
            © 2026 {company.contact.legal_name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
