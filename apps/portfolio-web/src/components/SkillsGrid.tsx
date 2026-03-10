interface Props {
  skills: string[];
}

export default function SkillsGrid({ skills }: Props) {
  if (!skills || skills.length === 0) return null;

  return (
    <section className="max-w-2xl mx-auto px-6 py-8">
      <h2 className="section-title">Skills</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full text-sm transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
