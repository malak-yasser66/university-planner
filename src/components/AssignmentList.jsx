export default function AssignmentList({
  assignments,
  courses,
  assignmentForm,
  assignmentSearch,
  assignmentCourseFilter,
  assignmentStatusFilter,
  onFormChange,
  onSearchChange,
  onCourseFilterChange,
  onStatusFilterChange,
  onCreateAssignment,
  onToggleAssignment,
  onDeleteAssignment,
  isDarkMode,
}) {
  const cardClasses = isDarkMode
    ? 'border-white/10 bg-zinc-900/70 text-slate-100'
    : 'border-rose-900/20 bg-[#1a0d12]/90 text-slate-100';

  const getCourseName = (courseId) => courses.find((course) => course.id === courseId)?.name ?? 'Unassigned';

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <div className={`rounded-[24px] border p-5 shadow-[0_0_30px_rgba(128,0,32,0.16)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:scale-[1.01] hover:border-rose-900/40 hover:shadow-[0_0_20px_rgba(128,0,32,0.35)] ${cardClasses}`}>
        <h3 className="text-lg font-semibold">Add assignment</h3>
        <form onSubmit={onCreateAssignment} className="mt-5 space-y-3">
          <input
            value={assignmentForm.title}
            onChange={(event) => onFormChange('title', event.target.value)}
            placeholder="Assignment title"
            className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out placeholder:text-slate-500 focus:border-rose-900/40"
          />
          <div className="grid gap-3 md:grid-cols-2">
            <select
              value={assignmentForm.courseId}
              onChange={(event) => onFormChange('courseId', event.target.value)}
              className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out focus:border-rose-900/40"
            >
              <option value="">Select course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={assignmentForm.dueDate}
              onChange={(event) => onFormChange('dueDate', event.target.value)}
              className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out focus:border-rose-900/40"
            />
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <select
              value={assignmentForm.status}
              onChange={(event) => onFormChange('status', event.target.value)}
              className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out focus:border-rose-900/40"
            >
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
            <select
              value={assignmentForm.priority}
              onChange={(event) => onFormChange('priority', event.target.value)}
              className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out focus:border-rose-900/40"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <button type="submit" className="rounded-2xl bg-gradient-to-r from-[#800020] via-[#a61d3d] to-[#53111f] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(128,0,32,0.35)]">
            Save assignment
          </button>
        </form>
      </div>

      <div className={`rounded-[24px] border p-5 shadow-[0_0_30px_rgba(128,0,32,0.16)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:scale-[1.01] hover:border-rose-900/40 hover:shadow-[0_0_20px_rgba(128,0,32,0.35)] ${cardClasses}`}>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold">Assignments</h3>
            <p className="mt-1 text-sm text-slate-400">Search, filter, and sort by the closest deadline.</p>
          </div>
          <div className="text-sm text-slate-400">{assignments.length} total</div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <input
            value={assignmentSearch}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search title"
            className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out placeholder:text-slate-500 focus:border-rose-900/40"
          />
          <select value={assignmentCourseFilter} onChange={(event) => onCourseFilterChange(event.target.value)} className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out focus:border-rose-900/40">
            <option value="all">All courses</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </select>
          <select value={assignmentStatusFilter} onChange={(event) => onStatusFilterChange(event.target.value)} className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out focus:border-rose-900/40">
            <option value="all">All statuses</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="mt-5 space-y-3">
          {assignments.map((assignment) => (
            <div key={assignment.id} className="rounded-2xl border border-white/10 bg-black/40 p-4 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-rose-900/40 hover:shadow-[0_0_15px_rgba(128,0,32,0.6)]">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-semibold">{assignment.title}</p>
                  <p className="mt-1 text-sm text-slate-400">{getCourseName(assignment.courseId)} · Due {assignment.dueDate}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${assignment.priority === 'High' ? 'bg-rose-500/20 text-rose-300' : assignment.priority === 'Medium' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                    {assignment.priority}
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${assignment.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-sky-500/20 text-sky-300'}`}>
                    {assignment.status}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => onToggleAssignment(assignment.id)} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 transition-all duration-300 ease-in-out hover:bg-white/10">
                  Mark {assignment.status === 'Completed' ? 'Pending' : 'Completed'}
                </button>
                <button type="button" onClick={() => onDeleteAssignment(assignment.id)} className="rounded-xl border border-rose-500/20 px-3 py-2 text-sm text-rose-300 transition-all duration-300 ease-in-out hover:bg-rose-500/10">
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
