import type { Technology } from "../hooks/useTechnologies";

interface YourStackProps {
  stack: Technology[];
  onRemoveItem: (id: string) => void;
  onRemoveAll: () => void;
}

export default function YourStack({
  stack,
  onRemoveItem,
  onRemoveAll,
}: YourStackProps) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:sticky lg:top-24 lg:col-span-3">
      {/* Header + Selected Count */}
      <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Your Stack</h3>
          <p className="mt-0.5 text-xs font-medium text-slate-500">
            {stack.length} Technology Selected
          </p>
        </div>

        {stack.length > 0 && (
          <button
            type="button"
            onClick={onRemoveAll}
            className="btn btn-ghost btn-xs text-xs font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700"
          >
            Remove All
          </button>
        )}
      </div>

      {/* Empty State or Single-Column Stack List */}
      {stack.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            Your stack is empty
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Click &ldquo;Add to Stack&rdquo; on any technology card to start
            building your stack.
          </p>
        </div>
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {stack.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-slate-50/70 p-2.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5">
                  <img
                    src={item.icon}
                    alt={item.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {item.name}
                  </p>
                  <span className="inline-block rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                    {item.category}
                  </span>
                </div>
              </div>

              <button
                type="button"
                aria-label={`Remove ${item.name} from stack`}
                onClick={() => onRemoveItem(item.id)}
                className="btn btn-ghost btn-xs btn-circle shrink-0 text-slate-500 hover:bg-rose-100 hover:text-rose-600"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}