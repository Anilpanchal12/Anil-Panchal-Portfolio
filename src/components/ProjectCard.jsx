import { ArrowUpRight, ExternalLink, Github, Images } from 'lucide-react';
import TiltCard from './TiltCard';
import MediaWithSkeleton from './MediaWithSkeleton';
import TechIcon from './TechIcon';
import { getProjectMedia } from './ProjectGallery';
import { useThemeColors } from '../hooks/useThemeColors';

function ProjectSchematic({ variant = 'default' }) {
  const colors = useThemeColors();

  return (
    <div className="studio-line-grid relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-paper-alt theme-surface">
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
}) {
  const media = getProjectMedia(project);
  const cover = media[0];
  const shotCount = media.length;

  return (
    <TiltCard
      as="article"
      maxTilt={3}
      className="studio-card group flex h-full flex-col overflow-hidden"
    >
      {/* Showcase Header — full screenshot visible with crisp, opaque badges */}
      <div className="relative border-b border-line bg-paper-alt theme-surface">
        {/* Top bar: Category badge keeps screenshot headers 100% unobstructed */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-line px-4 py-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3 py-1 font-mono text-[11px] font-medium text-ink shadow-sm">
            {project.index && <span className="font-semibold text-signal">{project.index}</span>}
            <span>{project.category || 'Project'}</span>
          </span>

          <div className="flex items-center gap-2">
            {project.status && (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] font-medium text-ink shadow-sm">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-success" aria-hidden="true" />
                {project.status}
              </span>
            )}

            {shotCount > 1 && (
              <span className="inline-flex items-center gap-1 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] font-medium text-ink shadow-sm">
                <Images className="h-3 w-3 shrink-0 text-signal" aria-hidden="true" />
                {shotCount} shots
              </span>
            )}
          </div>
        </div>

        {/* Full uncropped screenshot frame */}
        <div className="relative w-full overflow-hidden bg-paper-alt">
          {cover ? (
            <MediaWithSkeleton
              src={cover.src}
              alt={cover.alt}
              wrapperClassName="aspect-[16/10] w-full !bg-paper-alt p-2 sm:p-2.5"
              className="h-full w-full rounded-md object-contain object-center transition-opacity duration-300 group-hover:opacity-95"
              fallback={<ProjectSchematic variant={project.visualVariant} />}
            />
          ) : (
            <ProjectSchematic variant={project.visualVariant} />
          )}
        </div>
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
          <ul
            className="mt-5 flex flex-wrap items-start gap-x-2.5 gap-y-3.5"
            aria-label={`${project.title} technologies`}
          >
            {project.technologies.map((tech) => (
              <li key={tech}>
                <TechIcon name={tech} size="md" />
              </li>
            ))}
          </ul>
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
