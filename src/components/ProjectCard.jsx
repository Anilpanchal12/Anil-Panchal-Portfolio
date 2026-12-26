import { ArrowUpRight, Check, ExternalLink, Github, Plus } from 'lucide-react';
import TiltCard from './TiltCard';
import MediaWithSkeleton from './MediaWithSkeleton';
import { useThemeColors } from '../hooks/useThemeColors';

function ProjectSchematic({ variant = 'default' }) {
  const colors = useThemeColors();

  return (
    <div className="studio-line-grid relative flex h-56 w-full items-center justify-center overflow-hidden bg-paper-alt theme-surface sm:h-64">
      {variant === 'regression' ? (
        <svg
          viewBox="0 0 380 180"
          className="h-full w-full p-6 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="regArea" x1="0" y1="28" x2="0" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={colors.accent} stopOpacity="0.22" />
              <stop offset="100%" stopColor={colors.accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="28" y1="150" x2="352" y2="150" stroke={colors.border} strokeWidth="1.2" />
          <line x1="28" y1="22" x2="28" y2="150" stroke={colors.border} strokeWidth="1.2" />
          {[70, 128, 186, 244, 302].map((x) => (
            <line
              key={x}
              x1={x}
              y1="22"
              x2={x}
              y2="150"
              stroke={colors.border}
              strokeOpacity="0.35"
              strokeDasharray="3 4"
            />
          ))}
          <path
            d="M40 140 C112 118, 212 78, 342 28 L342 150 L40 150 Z"
            fill="url(#regArea)"
          />
          <path d="M40 140 C112 118, 212 78, 342 28" stroke={colors.accent} strokeWidth="2.4" />
          {[
            [56, 134], [82, 120], [108, 125], [134, 100], [160, 106],
            [188, 86], [214, 72], [240, 82], [268, 56], [296, 48], [328, 34],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i === 7 || i === 10 ? 5.5 : 3.5}
              fill={i === 7 || i === 10 ? colors.accentSecondary || colors.accent : colors.text}
            />
          ))}
        </svg>
      ) : variant === 'network' ? (
        <svg
          viewBox="0 0 380 180"
          className="h-full w-full p-6 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          fill="none"
          aria-hidden="true"
        >
          <g stroke={colors.border} strokeWidth="1.4">
            <line x1="76" y1="126" x2="184" y2="52" />
            <line x1="184" y1="52" x2="294" y2="90" />
            <line x1="184" y1="52" x2="226" y2="140" />
            <line x1="76" y1="126" x2="226" y2="140" />
            <line x1="226" y1="140" x2="294" y2="90" />
            <line x1="294" y1="90" x2="332" y2="36" />
          </g>
          {[
            [76, 126, 7, colors.text],
            [184, 52, 11, colors.accent],
            [294, 90, 8, colors.accentSecondary || colors.accent],
            [226, 140, 6, colors.secondary],
            [332, 36, 7, colors.accent],
          ].map(([cx, cy, r, fill], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} fill={fill} />
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 380 180" className="h-full w-full p-6" fill="none" aria-hidden="true">
          <rect x="64" y="34" width="252" height="112" rx="8" stroke={colors.text} strokeWidth="1.2" strokeOpacity="0.4" />
          <line x1="64" y1="72" x2="316" y2="72" stroke={colors.border} strokeWidth="1" />
          <circle cx="256" cy="90" r="14" fill={colors.accent} />
        </svg>
      )}
    </div>
  );
}

export default function ProjectCard({
  project,
  onOpenDetails,
  selected = false,
  onToggleSelect,
}) {
  return (
    <TiltCard
      as="article"
      maxTilt={3}
      className={`studio-card group flex h-full flex-col overflow-hidden ${
        selected ? '!border-signal ring-2 ring-signal/25' : ''
      }`}
    >
      {/* Showcase Header */}
      <div className="relative overflow-hidden border-b border-line">
        {project.image ? (
          <MediaWithSkeleton
            src={project.image}
            alt={project.title}
            wrapperClassName="h-56 w-full sm:h-64"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            fallback={<ProjectSchematic variant={project.visualVariant} />}
          />
        ) : (
          <ProjectSchematic variant={project.visualVariant} />
        )}

        {/* Top floating badges */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/92 px-3 py-1 font-mono text-[11px] font-medium text-ink backdrop-blur-sm">
            {project.index && <span className="text-signal">{project.index}</span>}
            <span>{project.category || 'Project'}</span>
          </span>

          {onToggleSelect && (
            <button
              type="button"
              onClick={(e) => onToggleSelect(project.id, e)}
              aria-pressed={selected}
              aria-label={
                selected
                  ? `Remove ${project.title} from stack`
                  : `Select ${project.title} to compare`
              }
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-[11px] font-medium backdrop-blur-sm transition ${
                selected
                  ? 'border-signal bg-signal text-accent-contrast'
                  : 'border-line-strong bg-surface/92 text-ink hover:border-signal hover:text-signal'
              }`}
            >
              {selected ? (
                <>
                  <Check className="h-3 w-3" />
                  Stacked
                </>
              ) : (
                <>
                  <Plus className="h-3 w-3" />
                  Select
                </>
              )}
            </button>
          )}
        </div>

        {/* Bottom status pill (only rendered when data exists) */}
        {project.status && (
          <div className="pointer-events-none absolute bottom-3 left-4">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface/92 px-2.5 py-1 font-mono text-[10px] font-medium text-ink backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              {project.status}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.7rem]">
            {project.title}
          </h3>
          {project.subtitle && (
            <p className="mt-1 font-mono text-xs font-medium text-signal">
              {project.subtitle}
            </p>
          )}
          <p className="mt-3.5 text-sm leading-relaxed text-stone">
            {project.description}
          </p>
        </div>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm leading-relaxed text-ink/90">
            {project.highlights.slice(0, 3).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span key={tech} className="studio-tag px-2.5 py-1 font-mono text-[11px]">
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Footer actions */}
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              className="group/btn inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-ink transition hover:text-signal"
            >
              View Case Details
              <ArrowUpRight className="h-4 w-4 text-signal transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </button>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-paper px-3 py-1.5 font-mono text-[11px] font-medium text-ink transition hover:border-signal hover:text-signal"
                >
                  <Github className="h-3.5 w-3.5" />
                  Code
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="studio-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-medium"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
