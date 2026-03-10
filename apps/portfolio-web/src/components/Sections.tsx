import { Portfolio, Service } from '@/lib/types';

interface AboutSectionProps {
  bio?: string;
  about?: string;
}

export function AboutSection({ bio, about }: AboutSectionProps) {
  if (!bio && !about) return null;

  return (
    <section className="max-w-2xl mx-auto px-6 py-8">
      <h2 className="section-title">About</h2>
      <div className="glass-card p-5">
        {bio && <p className="text-gray-300 font-medium mb-2">{bio}</p>}
        {about && <p className="text-gray-400 whitespace-pre-line">{about}</p>}
      </div>
    </section>
  );
}

interface ServicesSectionProps {
  services: Service[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  if (!services || services.length === 0) return null;

  return (
    <section className="max-w-2xl mx-auto px-6 py-8">
      <h2 className="section-title">Services</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service, index) => (
          <div key={index} className="glass-card p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-white">{service.name}</h3>
                {service.description && (
                  <p className="text-sm text-gray-400 mt-1">{service.description}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

interface FooterProps {
  fullName: string;
}

export function Footer({ fullName }: FooterProps) {
  return (
    <footer className="max-w-2xl mx-auto px-6 py-8 text-center border-t border-white/10 mt-8">
      <p className="text-sm text-gray-500">
        © {new Date().getFullYear()} {fullName}. Powered by{' '}
        <span className="font-semibold text-gray-400">skøld</span>
      </p>
    </footer>
  );
}
