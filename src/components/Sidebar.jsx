const sections = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'courses', label: 'Courses' },
  { id: 'assignments', label: 'Assignments' },
  { id: 'exams', label: 'Exams' },
  { id: 'notes', label: 'Notes' },
];

export default function Sidebar({ activeSection, onSelect, isDarkMode, sidebarOpen, onClose }) {
  const panelClasses = isDarkMode
    ? 'border-rose-900/30 bg-black/80 text-slate-100'
    : 'border-rose-900/30 bg-[#14070a]/90 text-slate-100';

  return (
    <>
      {sidebarOpen && (
        <button
          type="button"
          onClick={onClose}
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm md:hidden"
          aria-label="Close sidebar"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-72 border-r p-5 shadow-[0_0_50px_rgba(128,0,32,0.18)] transition-all duration-300 ease-in-out md:static md:w-72 md:translate-x-0 ${panelClasses} ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-300">Planner</p>
            <h2 className="mt-2 text-xl font-semibold">University Hub</h2>
          </div>
          <button type="button" className="rounded-full border border-white/10 bg-white/5 p-2 text-sm transition-all duration-300 hover:scale-105 hover:border-rose-900/40 md:hidden" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="mt-8 space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => {
                onSelect(section.id);
                onClose();
              }}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300 ease-in-out hover:scale-[1.01] hover:shadow-[0_0_15px_rgba(128,0,32,0.6)] ${
                activeSection === section.id
                  ? 'bg-gradient-to-r from-[#800020] via-[#a61d3d] to-[#53111f] text-white shadow-[0_0_20px_rgba(128,0,32,0.35)]'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <span>{section.label}</span>
              <span className="text-xs opacity-70">→</span>
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-rose-900/30 bg-gradient-to-br from-[#1a0d12] to-[#2f0f18] p-4 shadow-[0_0_20px_rgba(128,0,32,0.18)] transition-all duration-300 ease-in-out hover:shadow-[0_0_20px_rgba(128,0,32,0.6)]">
          <p className="text-sm font-semibold">Study focus</p>
          <p className="mt-2 text-sm text-slate-300 opacity-80">Keep your week organized with deadlines, exams, and notes in one place.</p>
        </div>
      </aside>
    </>
  );
}
