import { Experience } from '@/lib/types';

interface Props {
  experience: Experience[];
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function ExperienceTimeline({ experience }: Props) {
  if (!experience || experience.length === 0) return null;

  return (
    <section className="max-w-2xl mx-auto px-6 py-8">
      <h2 className="section-title">Experience</h2>
      <div className="space-y-6">
        {experience.map((exp, index) => (
          <div key={index} className="glass-card p-5">
            <div className="flex items-start gap-4">
              {/* Company Icon */}
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-semibold text-white">{exp.title}</h3>
                <p className="text-gray-300">{exp.company}</p>
                <p className="text-sm text-gray-400 mt-1">
                  {formatDate(exp.startDate)} - {exp.isCurrent ? 'Present' : exp.endDate ? formatDate(exp.endDate) : 'Present'}
                </p>

                {exp.highlights && exp.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {exp.highlights.map((highlight, hlIndex) => (
                      <li key={hlIndex} className="text-sm text-gray-300 flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
