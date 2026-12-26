import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Layers, Trash2, X } from 'lucide-react';
import HoldToConfirmButton from './HoldToConfirmButton';

export default function SelectionStackTray({
  items = [],
  label = 'Selected',
  onRemove,
  onClearAll,
  onCompare,
}) {
  return (
    <AnimatePresence>
      {items.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col justify-between gap-5 rounded-2xl border border-signal/40 bg-surface p-4 shadow-studio sm:flex-row sm:items-center sm:p-5 theme-surface"
          aria-live="polite"
        >
          <div className="flex min-w-0 items-center gap-4">
            {/* Animated overlapping stacked card badges */}
            <div className="relative flex h-12 w-20 shrink-0 items-center">
              {items.slice(0, 3).map((item, idx) => (
                <motion.div
                  key={item.id || item.title}
                  initial={{ opacity: 0, x: -12, scale: 0.85 }}
                  animate={{
                    opacity: 1,
                    x: idx * 14,
                    rotate: (idx - 1) * 4,
                    scale: 1 - idx * 0.04,
                  }}
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  style={{ zIndex: 10 - idx }}
                  className="absolute left-0 flex h-11 w-14 items-center justify-center rounded-lg border border-signal/50 bg-accent-soft font-mono text-[11px] font-semibold text-signal shadow-sm"
                >
                  {item.index || String(idx + 1).padStart(2, '0')}
                </motion.div>
              ))}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-signal">
                <Layers className="h-3.5 w-3.5" />
                <span>
                  {items.length} {label}
                </span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <button
                    key={item.id || item.title}
                    type="button"
                    onClick={() => onRemove?.(item.id)}
                    aria-label={`Remove ${item.title} from selection`}
                    className="inline-flex max-w-[200px] items-center gap-1 rounded-md border border-line bg-paper px-2 py-0.5 text-[11px] text-ink transition hover:border-danger hover:text-danger"
                  >
                    <span className="truncate">{item.title}</span>
                    <X className="h-3 w-3 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {onCompare && (
              <button
                type="button"
                onClick={onCompare}
                className="studio-btn-primary inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[11px] font-medium"
              >
                <Eye className="h-3.5 w-3.5" />
                {items.length > 1 ? 'Compare Stack' : 'Inspect'}
              </button>
            )}

            <HoldToConfirmButton
              onConfirm={onClearAll}
              holdLabel="Holding..."
              ariaLabel="Hold to clear selected stack"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Hold to Clear
            </HoldToConfirmButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
