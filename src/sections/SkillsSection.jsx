import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { skillCategories } from '../data/skills';
import SectionHeader from '../components/SectionHeader';
import SkillsGrid from '../components/SkillsGrid';
import EmptyState from '../components/EmptyState';
import DataCubeCanvas from '../components/three/DataCubeCanvas';

export default function SkillsSection() {
  const [selectedId, setSelectedId] = useState('all');

  const totalSkillCount = useMemo(
    () => skillCategories.reduce((sum, cat) => sum + (cat.skills?.length || 0), 0),
    []
  );

  const visibleCategories =
    selectedId === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="studio-section">
      <div className="studio-container">
        <SectionHeader
          id="skills-heading"
          index="02"
          eyebrow="Skills"
          title="Technical"
          highlight="toolkit."
          description="Categorized stack across data science, relational databases, BI tools, and web engineering."
          meta={`${totalSkillCount} Tools · ${skillCategories.length} Domains`}
        />

        {/* Studio Cube + Interactive Filter Bar */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="studio-card flex flex-col overflow-hidden lg:col-span-4">
            <div className="flex items-center justify-between border-b border-line bg-paper-alt/70 px-4 py-2.5 font-mono text-[11px] text-muted">
              <span>data_cube.3d</span>
              <span className="font-medium text-signal">Drag</span>
            </div>
            <div className="bg-gradient-to-b from-surface to-paper-alt">
              <DataCubeCanvas className="h-56 sm:h-64" />
            </div>
          </div>

          <div className="studio-card flex flex-col justify-between p-6 sm:p-9 lg:col-span-8">
            <div>
              <p className="font-mono text-xs font-medium text-signal">
                // filter_by_domain()
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Explore skills by focus area
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone">
                Quickly inspect core Python libraries, relational databases, ETL workflows,
                analytics dashboards, and full-stack web tooling.
              </p>
            </div>

            {skillCategories.length > 0 && (
              <div
                role="tablist"
                aria-label="Filter skills by domain"
                className="mt-7 flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedId === 'all'}
                  onClick={() => setSelectedId('all')}
                  className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition ${
                    selectedId === 'all'
                      ? 'border-signal bg-signal text-accent-contrast'
                      : 'border-line-strong bg-paper text-stone hover:border-signal hover:text-signal'
                  }`}
                >
                  All ({totalSkillCount})
                </button>
                {skillCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedId === cat.id}
                    onClick={() => setSelectedId(cat.id)}
                    className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition ${
                      selectedId === cat.id
                        ? 'border-signal bg-signal text-accent-contrast'
                        : 'border-line-strong bg-paper text-stone hover:border-signal hover:text-signal'
                    }`}
                  >
                    {cat.title} ({cat.skills?.length || 0})
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {visibleCategories.length === 0 ? (
            <EmptyState
              key="skills-empty"
              code="00"
              title="No matching skill domains"
              description="Reset the active filter to browse the complete technical stack."
              actions={
                <button
                  type="button"
                  onClick={() => setSelectedId('all')}
                  className="studio-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Show All Domains
                </button>
              }
            />
          ) : (
            <SkillsGrid key={selectedId} categories={visibleCategories} />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
