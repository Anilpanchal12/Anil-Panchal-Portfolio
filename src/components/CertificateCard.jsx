import { ArrowUpRight, Award, Calendar, Check, Plus } from 'lucide-react';
import TiltCard from './TiltCard';
import MediaWithSkeleton from './MediaWithSkeleton';

export default function CertificateCard({
  certificate,
  selected = false,
  onToggleSelect,
}) {
  return (
    <TiltCard
      as="article"
      maxTilt={2.5}
      className={`studio-card flex h-full flex-col overflow-hidden ${
        selected ? '!border-signal ring-2 ring-signal/25' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line bg-paper-alt/70 px-5 py-3">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          {certificate.index && (
            <span className="font-semibold text-cobalt">{certificate.index}</span>
          )}
          <span className="text-muted">{certificate.type || 'Certificate'}</span>
        </div>

        <div className="flex items-center gap-2">
          {onToggleSelect && (
            <button
              type="button"
              onClick={(e) => onToggleSelect(certificate.id, e)}
              aria-pressed={selected}
              aria-label={
                selected
                  ? `Remove ${certificate.title} from stack`
                  : `Select ${certificate.title}`
              }
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium transition ${
                selected
                  ? 'border-signal bg-signal text-accent-contrast'
                  : 'border-line-strong bg-surface text-ink hover:border-signal hover:text-signal'
              }`}
            >
              {selected ? (
                <>
                  <Check className="h-3 w-3" />
                  Saved
                </>
              ) : (
                <>
                  <Plus className="h-3 w-3" />
                  Save
                </>
              )}
            </button>
          )}
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-soft text-signal">
            <Award className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {certificate.image && (
        <MediaWithSkeleton
          src={certificate.image}
          alt={certificate.title}
          wrapperClassName="h-44 w-full border-b border-line"
        />
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">
          {certificate.title}
        </h3>
        <p className="mt-1.5 font-mono text-xs font-medium text-signal">
          {certificate.issuer}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
          {certificate.date && (
            <span className="inline-flex items-center gap-1.5 text-ink">
              <Calendar className="h-3.5 w-3.5 text-signal" />
              {certificate.date}
            </span>
          )}
          {certificate.duration && <span>· {certificate.duration}</span>}
        </div>

        {certificate.description && (
          <p className="mt-4 text-sm leading-relaxed text-stone">
            {certificate.description}
          </p>
        )}

        {certificate.tags && certificate.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {certificate.tags.map((tag) => (
              <span key={tag} className="studio-tag px-2.5 py-1 font-mono text-[11px]">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <span className="font-mono text-[11px] text-muted">
              {certificate.credentialId ? `ID · ${certificate.credentialId}` : 'Verified Record'}
            </span>
            {certificate.credentialUrl && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-signal transition hover:text-ink"
              >
                Credential
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
