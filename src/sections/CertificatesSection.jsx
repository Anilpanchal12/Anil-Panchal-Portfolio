import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GalleryHorizontal, LayoutGrid, RotateCcw } from 'lucide-react';
import { certificates } from '../data/certificates';
import SectionHeader from '../components/SectionHeader';
import CertificateCard from '../components/CertificateCard';
import SelectionStackTray from '../components/SelectionStackTray';
import CompareModal from '../components/CompareModal';
import SwipeDeck from '../components/SwipeDeck';
import EmptyState from '../components/EmptyState';

export default function CertificatesSection({ onParticleBurst }) {
  const [activeType, setActiveType] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedIds, setSelectedIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const types = useMemo(() => {
    const unique = new Set(certificates.map((c) => c.type).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, []);

  const selectedItems = useMemo(
    () => certificates.filter((c) => selectedIds.includes(c.id)),
    [selectedIds]
  );

  const visibleCertificates =
    activeType === 'All'
      ? certificates
      : certificates.filter((c) => c.type === activeType);

  const toggleSelect = (id, event) => {
    setSelectedIds((prev) => {
      const exists = prev.includes(id);
      if (!exists) onParticleBurst?.(event, 7);
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="studio-section studio-section-alt"
    >
      <div className="studio-container">
        <SectionHeader
          id="certificates-heading"
          index="05"
          eyebrow="Certificates"
          title="Credentials &"
          highlight="courses."
          description="Verified internships and coursework. Save multiple credentials to review together."
          meta={`${certificates.length} Verified`}
        />

        {certificates.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-3 sm:p-4 theme-surface">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter certificates">
              {types.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={activeType === t}
                  onClick={() => setActiveType(t)}
                  className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition ${
                    activeType === t
                      ? 'border-signal bg-signal text-accent-contrast'
                      : 'border-transparent bg-transparent text-stone hover:bg-paper-alt hover:text-ink'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Certificates layout"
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
        )}

        <SelectionStackTray
          items={selectedItems}
          label="Saved Credentials"
          onRemove={(id) => setSelectedIds((prev) => prev.filter((item) => item !== id))}
          onClearAll={() => setSelectedIds([])}
          onCompare={() => setCompareOpen(true)}
        />

        <AnimatePresence mode="wait">
          {visibleCertificates.length === 0 ? (
            <EmptyState
              key="certs-empty"
              code="00"
              title="No certificates match this type"
              description="Reset the filter to view all verified credentials."
              actions={
                <button
                  type="button"
                  onClick={() => setActiveType('All')}
                  className="studio-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Show All
                </button>
              }
            />
          ) : viewMode === 'swipe' ? (
            <motion.div
              key="certs-swipe"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <SwipeDeck
                items={visibleCertificates}
                label="Certificates swipe deck"
                renderItem={(cert) => (
                  <div className="mx-auto max-w-2xl">
                    <CertificateCard
                      certificate={cert}
                      selected={selectedIds.includes(cert.id)}
                      onToggleSelect={toggleSelect}
                    />
                  </div>
                )}
              />
            </motion.div>
          ) : (
            <motion.div
              key="certs-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 gap-8 md:grid-cols-2"
            >
              {visibleCertificates.map((cert, idx) => (
                <motion.div
                  key={cert.id || cert.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: idx * 0.06 }}
                  className="flex"
                >
                  <CertificateCard
                    certificate={cert}
                    selected={selectedIds.includes(cert.id)}
                    onToggleSelect={toggleSelect}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <CompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        title="Saved Credentials Review"
        items={selectedItems}
        type="certificate"
      />
    </section>
  );
}
