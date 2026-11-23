import { useEffect, useId, useState } from "react";
import { X } from "lucide-react";
import Input from "../ui/Input";
import Button from "../ui/Button";

function AddNoteModal({ open, onClose, setNotes }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const dialogTitleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  function handleSave() {
    if (title.trim() === "" || description.trim() === "") return;

    const newNote = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
    };

    setNotes((prev) => [newNote, ...prev]);

    setTitle("");
    setDescription("");

    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={dialogTitleId}
        className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-2xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 id={dialogTitleId} className="text-2xl font-bold">
            Create New Note
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close create note dialog"
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={22} />
          </button>
        </div>

        <Input
          label="Title"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className="mb-6">
          <label
            htmlFor={descriptionId}
            className="mb-2 block font-medium"
          >
            Description
          </label>

          <textarea
            id={descriptionId}
            rows="7"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write your note..."
            className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-5 py-3 hover:bg-slate-100"
          >
            Cancel
          </button>

          <Button onClick={handleSave}>Save Note</Button>
        </div>
      </div>
    </div>
  );
}

export default AddNoteModal;
