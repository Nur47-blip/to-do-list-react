import { cn } from '../lib/utils';

const STAT_WIDGET_VARIANTS = Object.freeze({
  LEAD: 'lead',
  SUCCESS: 'success',
  INFO: 'info',
});

const STAT_WIDGET_VARIANT_CLASSES = Object.freeze({
  [STAT_WIDGET_VARIANTS.LEAD]:
    'bg-linear-to-b from-lead-100 to-lead-200 text-lead-50',
  [STAT_WIDGET_VARIANTS.SUCCESS]:
    'bg-linear-to-b from-success-100 to-success-200 text-success-50',
  [STAT_WIDGET_VARIANTS.INFO]:
    'bg-linear-to-b from-info-100 to-info-200 text-info-50',
});

/**
 * @typedef {'lead' | 'success' | 'info'} StatWidgetVariant
 */

/**
 * @typedef {Object} StatWidgetProps
 * @property {React.ElementType | null} [Icon=null] Icon component rendered above the content.
 * @property {React.ReactNode} [label=''] Label displayed on the left side.
 * @property {React.ReactNode} [value=''] Value displayed on the right side.
 * @property {StatWidgetVariant | ''} [variant=''] Variant that controls the visual styling.
 */

/**
 * Displays a statistic with variant styling.
 */
export function StatWidget({ Icon = null, label = '', value = '', variant = '' }) {
  const variantClass = STAT_WIDGET_VARIANT_CLASSES[variant] ?? '';

  return (
    <div className={cn('flex-1 rounded-xl p-3', variantClass)}>
      <div className="mb-2 block">{Icon ? <Icon /> : null}</div>

      <div className="flex items-end justify-between">
        <span className="text-sm font-bold">{label}</span>
        <span className="text-[40px] leading-10 font-bold">{value}</span>
      </div>
    </div>
  );
}
