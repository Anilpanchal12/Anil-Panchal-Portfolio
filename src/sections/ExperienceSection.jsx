import { experience } from '../data/experience';
import SectionHeader from '../components/SectionHeader';
import ExperienceTimeline from '../components/ExperienceTimeline';
import EmptyState from '../components/EmptyState';

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="studio-section">
      <div className="studio-container">
        <SectionHeader
          id="experience-heading"
          index="04"
          eyebrow="Experience"
          title="Applied"
          highlight="experience."
          description="Practical internships and structured analytics training."
          meta={`${experience.length} ${experience.length === 1 ? 'Entry' : 'Entries'}`}
        />

        {experience.length === 0 ? (
          <EmptyState
            code="00"
            title="No experience entries yet"
            description="Entries added to src/data/experience.js will appear here automatically."
          />
        ) : (
          <ExperienceTimeline items={experience} />
        )}
      </div>
    </section>
  );
}
