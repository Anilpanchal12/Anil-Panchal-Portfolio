import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GalleryHorizontal, LayoutGrid, RotateCcw, Search, X } from 'lucide-react';
import { projects } from '../data/projects';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import SelectionStackTray from '../components/SelectionStackTray';
import CompareModal from '../components/CompareModal';
import SwipeDeck from '../components/SwipeDeck';
import EmptyState from '../components/EmptyState';

export default function ProjectsSection({ onParticleBurst }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeProject, setActiveProject] = useState(null);
  const [compareOpen, setCompareOpen] = useState(false);

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(unique), 'Selected'];
  }, []);

  const selectedItems = useMemo(
    () => projects.filter((p) => selectedIds.includes(p.id)),
    [selectedIds]
  );

  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (activeCategory === 'Selected' && !selectedIds.includes(p.id)) return false;
      if (
        activeCategory !== 'All' &&
        activeCategory !== 'Selected' &&
        p.category !== activeCategory
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        p.title,
        p.subtitle,
        p.category,
        p.description,
        ...(p.technologies || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query, selectedIds]);

  const toggleSelect = (id, event) => {
    setSelectedIds((prev) => {
      const exists = prev.includes(id);
      if (!exists) onParticleBurst?.(event, 8);
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const resetFilters = () => {
    setActiveCategory('All');
    setQuery('');
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="studio-section studio-section-alt"
    >
      <div className="studio-container">
        <SectionHeader
          id="projects-heading"
          index="03"
          eyebrow="Projects"
          title="Selected"
          highlight="work."
          description="Applied machine learning and full-stack data builds. Select multiple cards to stack and compare."
          meta={`${visibleProjects.length} of ${projects.length} Shown`}
        />

        {/* Filter, Search & Layout Controls */}
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-line bg-surface p-3 sm:p-4 lg:flex-row lg:items-center theme-surface">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const isSelectedTab = cat === 'Selected';
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition ${
                    isActive
                      ? 'border-signal bg-signal text-accent-contrast'
                      : 'border-transparent bg-transparent text-stone hover:bg-paper-alt hover:text-ink'
                  }`}
                >
                  {isSelectedTab ? `Selected (${selectedIds.length})` : cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stack or title..."
                aria-label="Filter projects by stack or keyword"
                className="w-full rounded-lg border border-line-strong bg-paper py-2 pl-9 pr-8 text-xs text-ink placeholder:text-muted transition focus:border-signal focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear project search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted transition hover:text-signal"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Projects layout"
              className="inline-flex rounded-lg border border-line bg-paper-alt p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                aria-label="Grid layout"
                className={`flex h-8 w-8 items-center justify-center rounded-md transition ${
                  viewMode === 'grid' ? 'bg-ink text-paper' : 'text-stone hover:text-ink'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('swipe')}
                aria-pressed={viewMode === 'swipe'}
                aria-label="Swipe deck layout"
                className={`flex h-8 w-8 items-center justify-center rounded-md transition ${
                  viewMode === 'swipe' ? 'bg-ink text-paper' : 'text-stone hover:text-ink'
                }`}
              >
                <GalleryHorizontal className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <SelectionStackTray
          items={selectedItems}
          label="Stacked Projects"
          onRemove={(id) => setSelectedIds((prev) => prev.filter((item) => item !== id))}
          onClearAll={() => setSelectedIds([])}
          onCompare={() => setCompareOpen(true)}
        />

        <AnimatePresence mode="wait">
          {visibleProjects.length === 0 ? (
            <EmptyState
              key="projects-empty"
              code="00"
              title={
                activeCategory === 'Selected'
                  ? 'Your comparison stack is empty'
                  : 'No projects match your filter'
              }
              description={
                activeCategory === 'Selected'
                  ? 'Click "Select" on any project card to build a side-by-side stack.'
                  : 'Try clearing your search keyword or switching back to all projects.'
              }
              actions={
                <button
                  type="button"
                  onClick={resetFilters}
                  className="studio-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Filters
                </button>
              }
            />
          ) : viewMode === 'swipe' ? (
            <motion.div
              key="projects-swipe"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <SwipeDeck
                items={visibleProjects}
                label="Featured projects swipe deck"
                renderItem={(project) => (
                  <div className="mx-auto max-w-3xl">
                    <ProjectCard
                      project={project}
                      selected={selectedIds.includes(project.id)}
                      onToggleSelect={toggleSelect}
                      onOpenDetails={setActiveProject}
                    />
                  </div>
                )}
              />
            </motion.div>
          ) : (
            <motion.div
              key="projects-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 gap-8 md:grid-cols-2"
            >
              {visibleProjects.map((project, idx) => (
                <motion.div
                  key={project.id || project.title}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: idx * 0.06 }}
                  className="flex"
                >
                  <ProjectCard
                    project={project}
                    selected={selectedIds.includes(project.id)}
                    onToggleSelect={toggleSelect}
                    onOpenDetails={setActiveProject}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

      <CompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        title="Project Stack Comparison"
        items={selectedItems}
        type="project"
      />
    </section>
  );
}
