interface Props {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState = ({ title, description, actionLabel, onAction }: Props) => (
  <div className="card-surface flex flex-col items-center gap-3 rounded-2xl p-6 text-center">
    <p className="text-lg font-semibold text-slate-800">{title}</p>
    {description && <p className="text-sm text-slate-600">{description}</p>}
    {actionLabel && onAction && (
      <button
        onClick={onAction}
        className="rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-primary-700 focus-outline"
      >
        {actionLabel}
      </button>
    )}
  </div>
);
