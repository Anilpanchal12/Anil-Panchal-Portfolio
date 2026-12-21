import { experience } from '../data/experience';
import SectionHeader from '../components/SectionHeader';
import ExperienceTimeline from '../components/ExperienceTimeline';

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="editorial-section">
      <div className="editorial-container">
        <SectionHeader
          id="experience-heading"
          index="04"
          eyebrow="Experience"
          title="Practical"
          serifAccent="training."
          description="Internships and hands-on roles managed directly in src/data/experience.js."
        />

        <ExperienceTimeline items={experience} />
      </div>
    </section>
  );
}
