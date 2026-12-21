import { ArrowUpRight, Award, Calendar } from 'lucide-react';
import TiltCard from './TiltCard';

/**
 * Reusable CertificateCard driven by src/data/certificates.js.
 * Gracefully handles optional `image`, `credentialUrl`, `credentialId`, `duration`, and `tags`.
 */
export default function CertificateCard({ certificate }) {
  return (
    <TiltCard as="article" maxTilt={3} className="flex h-full flex-col overflow-hidden">
      {certificate.image && (
        <div className="h-44 w-full overflow-hidden border-b border-line bg-surface">
          <img
            src={certificate.image}
            alt={certificate.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-2.5">
            {certificate.index && (
              <span className="font-mono text-xs font-semibold text-signal">
                {certificate.index}
              </span>
            )}
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
              {certificate.type || 'Certificate'}
            </span>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-paper text-signal">
            <Award className="h-4 w-4" />
          </span>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">
          {certificate.title}
        </h3>

        <p className="mt-1.5 text-sm font-semibold text-ink">
          {certificate.issuer}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-stone">
          {certificate.date && (
            <span className="inline-flex items-center gap-1.5">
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
              <span key={tag} className="editorial-tag px-2.5 py-1 font-mono text-[11px]">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            {certificate.credentialId ? (
              <span className="font-mono text-[11px] text-stone">
                ID: {certificate.credentialId}
              </span>
            ) : (
              <span className="font-mono text-[11px] uppercase tracking-wider text-stone">
                Verified Record
              </span>
            )}

            {certificate.credentialUrl && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium uppercase tracking-wider text-signal transition hover:text-ink"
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
