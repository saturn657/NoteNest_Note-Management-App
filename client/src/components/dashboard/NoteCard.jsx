import { Clock3, Pin, Trash2 } from "lucide-react";

function NoteCard({ title, description, onDelete, isPinned, onTogglePin }) {
  return (
    <div className={`group rounded-3xl border bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${isPinned ? "border-indigo-300 ring-1 ring-indigo-100" : "border-slate-200"}`}>
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        {isPinned && (
          <span className="rounded-full bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-600">
            Pinned
          </span>
        )}
      </div>

      <p className="mt-4 leading-7 text-slate-600">{description}</p>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Clock3 size={16} />
          Today
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePin}
            aria-label={isPinned ? `Unpin note: ${title}` : `Pin note: ${title}`}
            aria-pressed={isPinned}
            title={isPinned ? "Unpin note" : "Pin note"}
            className={`rounded-lg p-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 ${isPinned ? "bg-indigo-50 text-indigo-600" : "text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"}`}
          >
            <Pin size={17} />
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Delete note: ${title}`}
            title="Delete note"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-500"
          >
            <Trash2 size={17} />
          </button>
          <button
            type="button"
            className="rounded-lg bg-indigo-50 px-3 py-2 text-indigo-600 transition hover:bg-indigo-100"
          >
            Open
          </button>
        </div>
      </div>
    </div>
  );
}

export default NoteCard;
