import { useState } from 'react';
import { skillCategories } from '../data/skills';
import SectionHeader from '../components/SectionHeader';
import SkillsGrid from '../components/SkillsGrid';

export default function SkillsSection() {
  const [selectedId, setSelectedId] = useState('all');

  const visibleCategories =
    selectedId === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="editorial-section">
      <div className="editorial-container">
        <SectionHeader
          id="skills-heading"
          index="02"
          eyebrow="Capabilities"
          title="Technical"
          serifAccent="skills."
          description="Edit src/data/skills.js to add, update, or remove categories and tools automatically."
        />

        {skillCategories.length > 1 && (
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mb-8 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'all'}
              onClick={() => setSelectedId('all')}
              className={`border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition ${
                selectedId === 'all'
                  ? 'border-signal bg-signal text-accent-contrast'
                  : 'border-line-strong bg-transparent text-stone hover:border-ink hover:text-ink'
              }`}
            >
              All ({skillCategories.length})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedId === cat.id}
                onClick={() => setSelectedId(cat.id)}
                className={`border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition ${
                  selectedId === cat.id
                    ? 'border-signal bg-signal text-accent-contrast'
                    : 'border-line-strong bg-transparent text-stone hover:border-ink hover:text-ink'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        )}

        <SkillsGrid categories={visibleCategories} />
      </div>
    </section>
  );
}
