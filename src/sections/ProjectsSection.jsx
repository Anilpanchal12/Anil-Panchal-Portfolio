import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, []);

  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="editorial-section">
      <div className="editorial-container">
        <SectionHeader
          id="projects-heading"
          index="03"
          eyebrow="Selected Work"
          title="Featured"
          serifAccent="projects."
          description="Applied machine learning and full-stack data engineering builds. Rendered dynamically from src/data/projects.js."
        />

        {categories.length > 2 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition ${
                  activeCategory === cat
                    ? 'border-signal bg-signal text-accent-contrast'
                    : 'border-line-strong bg-transparent text-stone hover:border-ink hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {visibleProjects.length === 0 ? (
          <p className="border border-dashed border-line-strong p-6 text-sm text-stone">
            No projects configured yet. Add entries in <code>src/data/projects.js</code>.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {visibleProjects.map((project, idx) => (
              <motion.div
                key={project.id || project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="flex"
              >
                <ProjectCard project={project} onOpenDetails={setSelectedProject} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
