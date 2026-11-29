import { Clock3, Trash2 } from "lucide-react";

function NoteCard({ title, description, onDelete }) {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>

      <p className="mt-4 leading-7 text-slate-600">{description}</p>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Clock3 size={16} />
          Today
        </div>

        <div className="flex items-center gap-2">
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
