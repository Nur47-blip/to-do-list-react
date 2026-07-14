import { cn } from '../lib/utils';

/**
 * @param {React.ButtonHTMLAttributes<HTMLButtonElement>} props
 */
export function Button({ children, className, type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex cursor-pointer items-center gap-1 rounded-md border-none bg-neutral-900 px-2.5 py-1.5 text-center text-white',
        'disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
