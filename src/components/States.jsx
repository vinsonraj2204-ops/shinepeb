import { CircleAlert, Inbox, LoaderCircle, RefreshCw } from 'lucide-react';

export function Spinner({ label = 'Loading' }) {
  return (
    <div role="status" className="flex min-h-40 items-center justify-center gap-3 text-sm text-muted">
      <LoaderCircle className="animate-spin text-accent" size={22} /> {label}…
    </div>
  );
}

export function Skeletons({ count = 3, className = 'sm:grid-cols-2 lg:grid-cols-3', height = 'h-64' }) {
  return (
    <div role="status" aria-label="Loading" className={`grid gap-5 ${className}`}>
      {Array.from({ length: count }, (_, i) => <div key={i} className={`${height} animate-pulse rounded-xl bg-band`} />)}
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div role="alert" className="card flex flex-col items-center gap-3 px-6 py-12 text-center">
      <CircleAlert className="text-danger" />
      <p className="max-w-md text-muted">{error?.message || 'Something went wrong.'}</p>
      {onRetry && <button type="button" onClick={onRetry} className="btn btn-secondary btn-sm"><RefreshCw size={14} /> Try again</button>}
    </div>
  );
}

export function EmptyState({ title, children }) {
  return (
    <div className="card flex flex-col items-center gap-2 px-6 py-12 text-center">
      <Inbox className="text-muted" />
      <p className="font-semibold">{title}</p>
      {children && <div className="text-sm text-muted">{children}</div>}
    </div>
  );
}
