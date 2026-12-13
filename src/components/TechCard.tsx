import type { Technology } from "../hooks/useTechnologies";

interface TechCardProps {
  tech: Technology;
  isAdded: boolean;
  onAddToStack: (tech: Technology) => void;
}

export default function TechCard({
  tech,
  isAdded,
  onAddToStack,
}: TechCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-md">
      <div>
        <div className="mb-4 flex items-start justify-between gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 p-2">
            <img
              src={tech.icon}
              alt={tech.name}
              className="h-full w-full object-contain"
              loading="lazy"
            />
          </div>

          <span className="rounded-full bg-pink-50 px-2.5 py-1 text-[11px] font-semibold text-pink-600">
            {tech.badge}
          </span>
        </div>

        <h3 className="text-base font-bold text-slate-900">{tech.name}</h3>
        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
          {tech.description}
        </p>
      </div>

      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
              {tech.category}
            </span>
            <span className="font-medium text-slate-500">
              {tech.difficulty}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
            <span>★</span>
            <span className="text-slate-700">{tech.rating.toFixed(1)}</span>
          </span>
        </div>

        <button
          type="button"
          disabled={isAdded}
          onClick={() => onAddToStack(tech)}
          className={`btn btn-sm w-full rounded-lg border-0 text-xs font-semibold ${
            isAdded
              ? "cursor-not-allowed bg-slate-200 text-slate-600"
              : "bg-slate-900 text-white hover:bg-slate-800"
          }`}
        >
          {isAdded ? "✓ Added to Stack" : "Add to Stack"}
        </button>
      </div>
    </article>
  );
}