import { cloneElement, useId } from 'react';

export default function Field({ label, error, hint, required, children, className = '' }) {
  const id = useId();
  const note = error || hint;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}{!required && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {cloneElement(children, {
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': note ? `${id}-note` : undefined,
        'aria-required': required || undefined,
      })}
      {note && <p id={`${id}-note`} className={`mt-1.5 text-[13px] ${error ? 'text-danger' : 'text-muted'}`}>{note}</p>}
    </div>
  );
}
