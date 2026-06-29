export default function NotesPanel({ notes, noteForm, onNoteChange, onAddNote, onDeleteNote, isDarkMode }) {
  const cardClasses = isDarkMode
    ? 'border-white/10 bg-zinc-900/70 text-slate-100'
    : 'border-rose-900/20 bg-[#1a0d12]/90 text-slate-100';

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className={`rounded-[24px] border p-5 shadow-[0_0_30px_rgba(128,0,32,0.16)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:scale-[1.01] hover:border-rose-900/40 hover:shadow-[0_0_20px_rgba(128,0,32,0.35)] ${cardClasses}`}>
        <h3 className="text-lg font-semibold">Quick notes</h3>
        <form onSubmit={onAddNote} className="mt-5 space-y-3">
          <input
            value={noteForm.title}
            onChange={(event) => onNoteChange('title', event.target.value)}
            placeholder="Note title"
            className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out placeholder:text-slate-500 focus:border-rose-900/40"
          />
          <textarea
            value={noteForm.content}
            onChange={(event) => onNoteChange('content', event.target.value)}
            placeholder="Write your study note"
            rows={6}
            className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out placeholder:text-slate-500 focus:border-rose-900/40"
          />
          <button type="submit" className="rounded-2xl bg-gradient-to-r from-[#800020] via-[#a61d3d] to-[#53111f] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(128,0,32,0.35)]">
            Save note
          </button>
        </form>
      </div>

      <div className={`rounded-[24px] border p-5 shadow-[0_0_30px_rgba(128,0,32,0.16)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:scale-[1.01] hover:border-rose-900/40 hover:shadow-[0_0_20px_rgba(128,0,32,0.35)] ${cardClasses}`}>
        <h3 className="text-lg font-semibold">Study notes</h3>
        <div className="mt-4 space-y-3">
          {notes.map((note) => (
            <div key={note.id} className="rounded-2xl border border-white/10 bg-black/40 p-4 transition-all duration-300 ease-in-out hover:border-rose-900/40 hover:shadow-[0_0_15px_rgba(128,0,32,0.6)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{note.title}</p>
                  <p className="mt-2 text-sm text-slate-400">{note.content}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-500">Updated {new Date(note.updatedAt).toLocaleString()}</p>
                </div>
                <button type="button" onClick={() => onDeleteNote(note.id)} className="text-sm text-rose-300 transition-all duration-300 ease-in-out hover:text-rose-200">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
