import { cn } from '../lib/utils';

/**
 * @typedef {{ label: string, value: number }} Segment
 * @param {Object} props
 * @param {Segment[]} [props.segments]
 * @param {number | null} [props.selectedSegment]
 * @param {(segment: Segment) => void} [props.onSelectSegment]
 */
export function SegmentedControl({
  segments = [],
  selectedSegment = null,
  onSelectSegment = () => {},
}) {
  const selectSegment = (segment) => {
    if (segment.value !== selectedSegment) {
      onSelectSegment(segment);
    }
  };

  return (
    <nav className="inline-flex rounded-md bg-neutral-50 p-0.5" role="tablist">
      {segments.map((segment) => {
        const isSelected = selectedSegment === segment.value;
        return (
          <button
            key={segment.value}
            type="button"
            role="tab"
            aria-selected={isSelected}
            className={cn(
              'cursor-pointer rounded-[6px] border-none bg-none px-3.5 py-1.25 font-medium text-neutral-400',
              isSelected && 'bg-white text-inherit',
            )}
            onClick={() => selectSegment(segment)}
          >
            {segment.label}
          </button>
        );
      })}
    </nav>
  );
}
