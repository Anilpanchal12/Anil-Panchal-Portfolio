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
 * Reusable categorized Skills grid driven entirely by src/data/skills.js.
 * Gracefully handles optional `description`, `icon`, `index`, and `proficiency`.
 */
export default function SkillsGrid({ categories = [] }) {
  if (categories.length === 0) {
    return (
      <p className="border border-dashed border-line-strong p-6 text-sm text-stone">
        No skills configured yet. Add entries in <code>src/data/skills.js</code>.
      </p>
    );
  }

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
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className="editorial-card flex flex-col p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                {category.index && (
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-signal">
                    {category.index}
                  </p>
                )}
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink">
                  {category.title}
                </h3>
                {category.description && (
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {category.description}
                  </p>
                )}
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-paper text-ink">
                <CategoryIcon className="h-4 w-4" />
              </span>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {(category.skills || []).map((skill, sIdx) => {
                const name = typeof skill === 'string' ? skill : skill.name;
                const SkillIcon =
                  typeof skill === 'object' && skill.icon
                    ? iconMap[skill.icon] || Terminal
                    : Terminal;
                const proficiency =
                  typeof skill === 'object' ? skill.proficiency : '';

                return (
                  <motion.li
                    key={name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.32, delay: sIdx * 0.03 }}
                    className="group/skill flex items-center justify-between gap-3 border border-line bg-paper px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-ink">
                      <SkillIcon className="h-3.5 w-3.5 shrink-0 text-signal transition-transform duration-200 group-hover/skill:scale-110" />
                      <span className="truncate">{name}</span>
                    </span>
                    {proficiency && (
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-stone">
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
