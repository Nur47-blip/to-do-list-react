/**
 * @param {React.InputHTMLAttributes<HTMLInputElement>} props
 */
export function Input({ className = '', ...props }) {
  return (
    <input
      className={`flex-1 border-none bg-transparent font-medium focus:outline-none ${className}`}
      {...props}
    />
  );
}
