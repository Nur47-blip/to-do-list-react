import { cn } from '../lib/utils';

/**
 * @param {React.InputHTMLAttributes<HTMLInputElement>} props
 */
export function Checkbox({ className, ...props }) {
  return (
    <label className="relative flex cursor-pointer">
      <input
        type="checkbox"
        className={cn('peer absolute size-0 cursor-pointer opacity-0', className)}
        {...props}
      />
      <span
        aria-hidden="true"
        className={cn(
          'margin-0 inline-block size-5 rounded-[6px] bg-white',
          'border border-solid border-neutral-100',
          'peer-checked:border-blue peer-checked:after:block',
          'after:mt-[50%] after:ml-[50%] after:size-3.5 after:translate-x-[-50%] after:translate-y-[-50%]',
          "after:bg-[url('./assets/images/icon-check.svg')]",
        )}
      />
    </label>
  );
}
