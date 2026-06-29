export default function CourseManager({ courses, courseForm, courseProgresses, onFormChange, onAddCourse, onRemoveCourse, isDarkMode }) {
  const cardClasses = isDarkMode
    ? 'border-white/10 bg-zinc-900/70 text-slate-100'
    : 'border-rose-900/20 bg-[#1a0d12]/90 text-slate-100';

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className={`rounded-[24px] border p-5 shadow-[0_0_30px_rgba(128,0,32,0.16)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:scale-[1.01] hover:border-rose-900/40 hover:shadow-[0_0_20px_rgba(128,0,32,0.35)] ${cardClasses}`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Manage courses</h3>
            <p className="mt-1 text-sm text-slate-400">Add the classes you are currently taking.</p>
          </div>
        </div>

        <form onSubmit={onAddCourse} className="mt-5 space-y-3">
          <input
            value={courseForm.name}
            onChange={(event) => onFormChange('name', event.target.value)}
            placeholder="Course name"
            className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out placeholder:text-slate-500 focus:border-rose-900/40"
          />
          <div className="grid gap-3 md:grid-cols-2">
            <input
              value={courseForm.code}
              onChange={(event) => onFormChange('code', event.target.value)}
              placeholder="Course code"
              className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out placeholder:text-slate-500 focus:border-rose-900/40"
            />
            <input
              type="number"
              value={courseForm.creditHours}
              onChange={(event) => onFormChange('creditHours', event.target.value)}
              placeholder="Credit hours"
              className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-300 ease-in-out placeholder:text-slate-500 focus:border-rose-900/40"
            />
          </div>
          <button type="submit" className="rounded-2xl bg-gradient-to-r from-[#800020] via-[#a61d3d] to-[#53111f] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(128,0,32,0.35)]">
            Add course
          </button>
        </form>
      </div>

      <div className={`rounded-[24px] border p-5 shadow-[0_0_30px_rgba(128,0,32,0.16)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:scale-[1.01] hover:border-rose-900/40 hover:shadow-[0_0_20px_rgba(128,0,32,0.35)] ${cardClasses}`}>
        <h3 className="text-lg font-semibold">Courses overview</h3>
        <div className="mt-4 space-y-3">
          {courses.map((course) => {
            const progress = courseProgresses[course.id] ?? 0;
            return (
              <div key={course.id} className="rounded-2xl border border-white/10 bg-black/40 p-4 transition-all duration-300 ease-in-out hover:border-rose-900/40 hover:shadow-[0_0_15px_rgba(128,0,32,0.6)]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{course.name}</p>
                    <p className="mt-1 text-sm text-slate-400">{course.code} · {course.creditHours} credits</p>
                  </div>
                  <button type="button" onClick={() => onRemoveCourse(course.id)} className="text-sm text-rose-300 transition-all duration-300 ease-in-out hover:text-rose-200">
                    Remove
                  </button>
                </div>
                <div className="mt-3 h-2 rounded-full bg-zinc-800/90">
                  <div className="h-2 rounded-full bg-gradient-to-r from-[#800020] via-[#a61d3d] to-[#53111f]" style={{ width: `${progress}%` }} />
                </div>
                <p className="mt-2 text-sm text-slate-400">Completion: {progress}%</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
