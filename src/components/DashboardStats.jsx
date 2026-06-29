export default function DashboardStats({ stats, isDarkMode }) {
  const cardClasses = isDarkMode
    ? 'border-white/10 bg-zinc-900/70 text-slate-100'
    : 'border-rose-900/20 bg-[#1a0d12]/90 text-slate-100';

  const statCards = [
    { label: 'Courses', value: stats.totalCourses, hint: 'Tracked this term' },
    { label: 'Completed', value: `${stats.completedAssignments}/${stats.totalAssignments}`, hint: 'Assignments done' },
    { label: 'Urgent', value: stats.urgentAssignments, hint: 'Due in 3 days' },
    { label: 'Exams', value: stats.upcomingExams, hint: 'Upcoming this term' },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {statCards.map((card) => (
        <div key={card.label} className={`rounded-[24px] border p-5 shadow-[0_0_30px_rgba(128,0,32,0.16)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:scale-[1.01] hover:border-rose-900/40 hover:shadow-[0_0_20px_rgba(128,0,32,0.6)] ${cardClasses}`}>
          <p className="text-sm text-slate-400">{card.label}</p>
          <p className="mt-3 text-3xl font-semibold">{card.value}</p>
          <p className="mt-2 text-sm text-slate-400">{card.hint}</p>
        </div>
      ))}

      <div className={`rounded-[24px] border p-5 shadow-[0_0_30px_rgba(128,0,32,0.16)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:shadow-[0_0_20px_rgba(128,0,32,0.6)] md:col-span-2 xl:col-span-4 ${cardClasses}`}>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-slate-400">Next deadline</p>
            <p className="mt-2 text-xl font-semibold">{stats.nextDeadlineLabel}</p>
          </div>
          <div className="rounded-2xl border border-rose-900/30 bg-gradient-to-r from-[#800020] to-[#4b0f1a] px-4 py-3 text-sm text-white shadow-[0_0_15px_rgba(128,0,32,0.6)]">
            {stats.pendingAssignments} pending assignments remain
          </div>
        </div>
      </div>
    </div>
  );
}
