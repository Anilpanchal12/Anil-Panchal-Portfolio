import { useState } from 'react';
import { skillCategories } from '../data/skills';
import SectionHeader from '../components/SectionHeader';
import SkillsGrid from '../components/SkillsGrid';
import DataCubeCanvas from '../components/three/DataCubeCanvas';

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

        {/* Interactive 3D Data Cube + Filter Controls */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="editorial-card flex flex-col overflow-hidden lg:col-span-4">
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                Fig. 03 — Data Cube
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
                Drag
              </span>
            </div>
            <DataCubeCanvas className="h-56 sm:h-64" />
          </div>

          <div className="editorial-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
                Structured Stack
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
                Filter capabilities by domain
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone">
                Spanning exploratory data analysis, statistical modeling, relational database
                design, BI dashboards, and full-stack application deployment.
              </p>
            </div>

            {skillCategories.length > 1 && (
              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="mt-6 flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedId === 'all'}
                  onClick={() => setSelectedId('all')}
                  className={`border px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition ${
                    selectedId === 'all'
                      ? 'border-signal bg-signal text-accent-contrast'
                      : 'border-line-strong bg-paper text-stone hover:border-ink hover:text-ink'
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
                    className={`border px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition ${
                      selectedId === cat.id
                        ? 'border-signal bg-signal text-accent-contrast'
                        : 'border-line-strong bg-paper text-stone hover:border-ink hover:text-ink'
                    }`}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <SkillsGrid categories={visibleCategories} />
      </div>
    </section>
  );
}
