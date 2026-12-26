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

            {/* Interactive Skill Tiles */}
            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {(category.skills || []).map((skill, sIdx) => {
                const name = typeof skill === 'string' ? skill : skill.name;
                const SkillIcon =
                  typeof skill === 'object' && skill.icon
                    ? iconMap[skill.icon] || Terminal
                    : Terminal;
                const proficiency = typeof skill === 'object' ? skill.proficiency : '';

                return (
                  <motion.li
                    key={name}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.28, delay: sIdx * 0.03 }}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-paper px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-signal/60 hover:bg-accent-soft/40"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-ink">
                      <SkillIcon className="h-4 w-4 shrink-0 text-signal transition-transform duration-200 group-hover:scale-110" />
                      <span className="truncate">{name}</span>
                    </span>
                    {proficiency && (
                      <span className="shrink-0 rounded-md bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-muted group-hover:text-signal">
                        {proficiency}
                      </span>
                    )}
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
