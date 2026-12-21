import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import TiltCard from './TiltCard';
import { useThemeColors } from '../hooks/useThemeColors';

/**
 * Architectural editorial diagram shown when a project doesn't specify a custom image.
 * Colors come live from CSS theme variables.
 */
function ProjectSchematic({ variant = 'default' }) {
  const colors = useThemeColors();

  return (
    <div className="editorial-grid-lines relative flex h-52 w-full items-center justify-center overflow-hidden border-b border-line bg-surface theme-surface">
      {variant === 'regression' ? (
        <svg
          viewBox="0 0 360 170"
          className="h-full w-full p-5 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          fill="none"
          aria-hidden="true"
        >
          <line x1="28" y1="142" x2="332" y2="142" stroke={colors.border} strokeWidth="1.2" />
          <line x1="28" y1="24" x2="28" y2="142" stroke={colors.border} strokeWidth="1.2" />
          {/* Scatter points */}
          {[
            [56, 126], [78, 114], [102, 119], [124, 96], [148, 102],
            [176, 84], [198, 72], [224, 80], [250, 56], [278, 48], [306, 36],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i === 7 || i === 10 ? 5 : 3.5}
              fill={i === 7 || i === 10 ? colors.accent : colors.text}
            />
          ))}
          {/* Fitted curve */}
          <path
            d="M42 132 C108 112, 198 78, 322 30"
            stroke={colors.accent}
            strokeWidth="1.8"
          />
        </svg>
      ) : variant === 'network' ? (
        <svg
          viewBox="0 0 360 170"
          className="h-full w-full p-5 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          fill="none"
          aria-hidden="true"
        >
          <g stroke={colors.border} strokeWidth="1.2">
            <line x1="78" y1="118" x2="178" y2="52" />
            <line x1="178" y1="52" x2="282" y2="86" />
            <line x1="178" y1="52" x2="218" y2="132" />
            <line x1="78" y1="118" x2="218" y2="132" />
            <line x1="218" y1="132" x2="282" y2="86" />
            <line x1="282" y1="86" x2="314" y2="38" />
          </g>
          {[
            [78, 118, 6, colors.text],
            [178, 52, 9, colors.accent],
            [282, 86, 6.5, colors.text],
            [218, 132, 5.5, colors.secondary],
            [314, 38, 6, colors.accent],
          ].map(([cx, cy, r, fill], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} fill={fill} />
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 360 170" className="h-full w-full p-6" fill="none" aria-hidden="true">
          <rect x="65" y="34" width="230" height="102" stroke={colors.text} strokeWidth="1.2" strokeOpacity="0.4" />
          <line x1="65" y1="68" x2="295" y2="68" stroke={colors.border} strokeWidth="1" />
          <line x1="145" y1="34" x2="145" y2="136" stroke={colors.border} strokeWidth="1" />
          <circle cx="242" cy="85" r="14" fill={colors.accent} />
        </svg>
      )}
    </div>
  );
}

/**
 * Reusable editorial ProjectCard with subtle 3D tilt hover and optional media/links.
 */
export default function ProjectCard({ project, onOpenDetails }) {
  const hasImage = Boolean(project.image);

  return (
    <TiltCard as="article" maxTilt={3.5} className="group flex h-full flex-col overflow-hidden">
      {/* Visual header: image (lazy-loaded) or dynamic theme-aware schematic */}
      <div className="relative overflow-hidden">
        {hasImage ? (
          <div className="h-52 w-full overflow-hidden border-b border-line bg-surface">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <ProjectSchematic variant={project.visualVariant} />
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="border border-line-strong bg-paper/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink">
            {project.index ? `${project.index} · ` : ''}
            {project.category || 'Project'}
          </span>
          {project.status && (
            <span className="border border-line bg-paper/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-stone">
              {project.status}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
            {project.title}
          </h3>
          {project.subtitle && (
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-signal">
              {project.subtitle}
            </p>
          )}
          <p className="mt-3.5 text-sm leading-relaxed text-stone">
            {project.description}
          </p>
        </div>

        {/* Highlights preview */}
        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm leading-relaxed text-ink/85">
            {project.highlights.slice(0, 3).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Technology tags */}
        {project.technologies && project.technologies.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="editorial-tag px-2.5 py-1 font-mono text-[11px]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-ink transition hover:text-signal"
          >
            Case Details
            <ArrowUpRight className="h-4 w-4 text-signal" />
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex items-center gap-1.5 border border-line-strong px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink transition hover:border-ink"
              >
                <Github className="h-3.5 w-3.5" />
                Code
              </a>
            ) : null}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="editorial-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Demo
              </a>
            ) : null}
          </div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
