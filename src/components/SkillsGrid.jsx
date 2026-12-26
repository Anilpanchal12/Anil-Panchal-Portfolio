import { motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Terminal,
  Wrench,
} from 'lucide-react';
import TechIcon from './TechIcon';

const iconMap = {
  brain: BrainCircuit,
  database: Database,
  code: Code2,
  barChart: BarChart3,
  layers: Layers,
  wrench: Wrench,
  terminal: Terminal,
};

/**
 * Categorized Studio Skill Tiles driven from src/data/skills.js.
 * Renders recognizable local technology logos with hover & focus tooltips
 * exposing full technology names and proficiency levels for accessibility.
 */
export default function SkillsGrid({ categories = [] }) {
  if (categories.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {categories.map((category, idx) => {
        const CategoryIcon = iconMap[category.icon] || Layers;
        return (
          <motion.article
            key={category.id || category.title}
            layout
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: idx * 0.05 }}
            className="studio-card flex flex-col p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div className="min-w-0">
                {category.index && (
                  <p className="font-mono text-[11px] font-medium text-cobalt">
                    {category.index} · category
                  </p>
                )}
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  {category.title}
                </h3>
                {category.description && (
                  <p className="mt-1.5 text-sm leading-relaxed text-stone">
                    {category.description}
                  </p>
                )}
              </div>

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-accent-soft text-signal">
                <CategoryIcon className="h-5 w-5" />
              </span>
            </div>

            {/* Recognizable local technology icons with centered labels underneath */}
            <ul
              className="mt-6 flex flex-wrap items-start gap-x-3 gap-y-4 sm:gap-x-4"
              aria-label={`${category.title} technologies`}
            >
              {(category.skills || []).map((skill, sIdx) => {
                const name = typeof skill === 'string' ? skill : skill.name;
                const proficiency = typeof skill === 'object' ? skill.proficiency : '';

                return (
                  <motion.li
                    key={name}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.26, delay: sIdx * 0.03 }}
                  >
                    <TechIcon name={name} subtitle={proficiency} size="lg" />
                  </motion.li>
                );
              })}
            </ul>
          </motion.article>
        );
      })}
    </div>
  );
}
