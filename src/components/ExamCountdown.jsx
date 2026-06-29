export default function ExamCountdown({ exams, courses, now, isDarkMode }) {
  const cardClasses = isDarkMode
    ? 'border-white/10 bg-zinc-900/70 text-slate-100'
    : 'border-rose-900/20 bg-[#1a0d12]/90 text-slate-100';

  const getCourseName = (courseId) => courses.find((course) => course.id === courseId)?.name ?? 'General';

  const getCountdown = (examDate, examTime) => {
    const target = new Date(`${examDate}T${examTime || '00:00'}`);
    const diff = target.getTime() - now.getTime();
    if (diff <= 0) return { days: 0, hours: 0, label: 'Started' };
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    return { days, hours, label: `${days}d ${hours}h left` };
  };

  const upcomingExams = [...exams].sort((a, b) => new Date(`${a.date}T${a.time || '00:00'}`) - new Date(`${b.date}T${b.time || '00:00'}`));
  const closestExam = upcomingExams[0];
  const countdown = closestExam ? getCountdown(closestExam.date, closestExam.time) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <div className={`rounded-[24px] border p-5 shadow-[0_0_30px_rgba(128,0,32,0.16)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:scale-[1.01] hover:border-rose-900/40 hover:shadow-[0_0_20px_rgba(128,0,32,0.35)] ${cardClasses}`}>
        <p className="text-sm uppercase tracking-[0.3em] text-rose-300">Closest exam</p>
        {closestExam ? (
          <>
            <h3 className="mt-3 text-2xl font-semibold">{closestExam.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{getCourseName(closestExam.courseId)} · {closestExam.date} at {closestExam.time || 'TBD'}</p>
            <div className="mt-5 rounded-2xl border border-rose-900/30 bg-gradient-to-br from-[#1a0d12] to-[#2f0f18] p-4 shadow-[0_0_20px_rgba(128,0,32,0.18)]">
              <p className="text-4xl font-semibold">{countdown?.days}d {countdown?.hours}h</p>
              <p className="mt-2 text-sm text-slate-300">{countdown?.label}</p>
            </div>
          </>
        ) : (
          <p className="mt-4 text-sm text-slate-400">No exams scheduled yet.</p>
        )}
      </div>

      <div className={`rounded-[24px] border p-5 shadow-[0_0_30px_rgba(128,0,32,0.16)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:scale-[1.01] hover:border-rose-900/40 hover:shadow-[0_0_20px_rgba(128,0,32,0.35)] ${cardClasses}`}>
        <h3 className="text-lg font-semibold">Upcoming exams</h3>
        <div className="mt-4 space-y-3">
          {upcomingExams.map((exam) => {
            const countdownValue = getCountdown(exam.date, exam.time);
            return (
              <div key={exam.id} className="rounded-2xl border border-white/10 bg-black/40 p-4 transition-all duration-300 ease-in-out hover:border-rose-900/40 hover:shadow-[0_0_15px_rgba(128,0,32,0.6)]">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-semibold">{exam.title}</p>
                    <p className="mt-1 text-sm text-slate-400">{getCourseName(exam.courseId)} · {exam.date} · {exam.time || 'TBD'}</p>
                  </div>
                  <div className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">
                    {countdownValue.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
