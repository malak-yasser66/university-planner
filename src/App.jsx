import { useEffect, useMemo, useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import Sidebar from './components/Sidebar';
import DashboardStats from './components/DashboardStats';
import CourseManager from './components/CourseManager';
import AssignmentList from './components/AssignmentList';
import ExamCountdown from './components/ExamCountdown';
import NotesPanel from './components/NotesPanel';

const starterCourses = [
  { id: 1, name: 'Calculus II', code: 'MATH201', creditHours: 3 },
  { id: 2, name: 'Data Structures', code: 'CSCI220', creditHours: 4 },
  { id: 3, name: 'Computer Graphics', code: 'CSCI310', creditHours: 3 },
];

const starterAssignments = [
  { id: 1, title: 'Linear Algebra worksheet', courseId: 1, dueDate: '2026-07-03', status: 'Pending', priority: 'High' },
  { id: 2, title: 'Tree traversal report', courseId: 2, dueDate: '2026-07-05', status: 'Completed', priority: 'Medium' },
  { id: 3, title: 'Rendering lab', courseId: 3, dueDate: '2026-07-01', status: 'Pending', priority: 'High' },
];

const starterExams = [
  { id: 1, title: 'Calculus II Midterm', courseId: 1, date: '2026-07-12', time: '09:00' },
  { id: 2, title: 'Data Structures Quiz', courseId: 2, date: '2026-07-16', time: '14:00' },
];

const starterNotes = [
  { id: 1, title: 'Study plan', content: 'Review chapter 4 before the quiz.', updatedAt: '2026-06-29T09:00:00' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [courses, setCourses] = useLocalStorage('planner-courses', starterCourses);
  const [assignments, setAssignments] = useLocalStorage('planner-assignments', starterAssignments);
  const [exams, setExams] = useLocalStorage('planner-exams', starterExams);
  const [notes, setNotes] = useLocalStorage('planner-notes', starterNotes);
  const [courseForm, setCourseForm] = useState({ name: '', code: '', creditHours: '' });
  const [assignmentForm, setAssignmentForm] = useState({ title: '', courseId: '', dueDate: '', status: 'Pending', priority: 'Medium' });
  const [assignmentSearch, setAssignmentSearch] = useState('');
  const [assignmentCourseFilter, setAssignmentCourseFilter] = useState('all');
  const [assignmentStatusFilter, setAssignmentStatusFilter] = useState('all');
  const [noteForm, setNoteForm] = useState({ title: '', content: '' });
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  const stats = useMemo(() => {
    const completedAssignments = assignments.filter((assignment) => assignment.status === 'Completed').length;
    const pendingAssignments = assignments.filter((assignment) => assignment.status !== 'Completed').length;
    const today = new Date();
    const urgentAssignments = assignments.filter((assignment) => {
      const due = new Date(`${assignment.dueDate}T00:00:00`);
      const delta = due.getTime() - today.getTime();
      return assignment.status !== 'Completed' && delta >= 0 && delta <= 3 * 24 * 60 * 60 * 1000;
    }).length;

    const sortedAssignments = [...assignments].filter((assignment) => assignment.status !== 'Completed').sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    const nextDeadline = sortedAssignments[0];
    const nextDeadlineLabel = nextDeadline ? `${nextDeadline.title} · ${nextDeadline.dueDate}` : 'No pending deadlines';

    const courseProgresses = Object.fromEntries(
      courses.map((course) => {
        const courseAssignments = assignments.filter((assignment) => assignment.courseId === course.id);
        const completedCount = courseAssignments.filter((assignment) => assignment.status === 'Completed').length;
        const percentage = courseAssignments.length ? Math.round((completedCount / courseAssignments.length) * 100) : 0;
        return [course.id, percentage];
      }),
    );

    return {
      totalCourses: courses.length,
      totalAssignments: assignments.length,
      completedAssignments,
      pendingAssignments,
      urgentAssignments,
      upcomingExams: exams.length,
      nextDeadlineLabel,
      courseProgresses,
    };
  }, [assignments, courses, exams]);

  const filteredAssignments = useMemo(() => {
    return assignments
      .filter((assignment) => assignment.title.toLowerCase().includes(assignmentSearch.toLowerCase()))
      .filter((assignment) => (assignmentCourseFilter === 'all' ? true : String(assignment.courseId) === assignmentCourseFilter))
      .filter((assignment) => (assignmentStatusFilter === 'all' ? true : assignment.status === assignmentStatusFilter))
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }, [assignments, assignmentCourseFilter, assignmentSearch, assignmentStatusFilter]);

  const handleAddCourse = (event) => {
    event.preventDefault();
    if (!courseForm.name.trim()) return;
    setCourses((current) => [
      ...current,
      { id: Date.now(), name: courseForm.name.trim(), code: courseForm.code.trim() || 'TBD', creditHours: Number(courseForm.creditHours) || 0 },
    ]);
    setCourseForm({ name: '', code: '', creditHours: '' });
  };

  const handleRemoveCourse = (courseId) => {
    setCourses((current) => current.filter((course) => course.id !== courseId));
    setAssignments((current) => current.filter((assignment) => assignment.courseId !== courseId));
    setExams((current) => current.filter((exam) => exam.courseId !== courseId));
  };

  const handleAddAssignment = (event) => {
    event.preventDefault();
    if (!assignmentForm.title.trim()) return;
    setAssignments((current) => [
      ...current,
      {
        id: Date.now(),
        title: assignmentForm.title.trim(),
        courseId: assignmentForm.courseId ? Number(assignmentForm.courseId) : '',
        dueDate: assignmentForm.dueDate,
        status: assignmentForm.status,
        priority: assignmentForm.priority,
      },
    ]);
    setAssignmentForm({ title: '', courseId: '', dueDate: '', status: 'Pending', priority: 'Medium' });
  };

  const handleToggleAssignment = (assignmentId) => {
    setAssignments((current) => current.map((assignment) => (assignment.id === assignmentId ? { ...assignment, status: assignment.status === 'Completed' ? 'Pending' : 'Completed' } : assignment)));
  };

  const handleDeleteAssignment = (assignmentId) => {
    setAssignments((current) => current.filter((assignment) => assignment.id !== assignmentId));
  };

  const handleAddExam = (event) => {
    event.preventDefault();
    if (!assignmentForm.title.trim()) return;
  };

  const handleAddNote = (event) => {
    event.preventDefault();
    if (!noteForm.title.trim() && !noteForm.content.trim()) return;
    setNotes((current) => [
      ...current,
      { id: Date.now(), title: noteForm.title.trim() || 'Untitled note', content: noteForm.content.trim(), updatedAt: new Date().toISOString() },
    ]);
    setNoteForm({ title: '', content: '' });
  };

  const handleDeleteNote = (noteId) => {
    setNotes((current) => current.filter((note) => note.id !== noteId));
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'courses':
        return <CourseManager courses={courses} courseForm={courseForm} courseProgresses={stats.courseProgresses} onFormChange={(field, value) => setCourseForm((current) => ({ ...current, [field]: value }))} onAddCourse={handleAddCourse} onRemoveCourse={handleRemoveCourse} isDarkMode={isDarkMode} />;
      case 'assignments':
        return <AssignmentList assignments={filteredAssignments} courses={courses} assignmentForm={assignmentForm} assignmentSearch={assignmentSearch} assignmentCourseFilter={assignmentCourseFilter} assignmentStatusFilter={assignmentStatusFilter} onFormChange={(field, value) => setAssignmentForm((current) => ({ ...current, [field]: value }))} onSearchChange={setAssignmentSearch} onCourseFilterChange={setAssignmentCourseFilter} onStatusFilterChange={setAssignmentStatusFilter} onCreateAssignment={handleAddAssignment} onToggleAssignment={handleToggleAssignment} onDeleteAssignment={handleDeleteAssignment} isDarkMode={isDarkMode} />;
      case 'exams':
        return <ExamCountdown exams={exams} courses={courses} now={now} isDarkMode={isDarkMode} />;
      case 'notes':
        return <NotesPanel notes={notes} noteForm={noteForm} onNoteChange={(field, value) => setNoteForm((current) => ({ ...current, [field]: value }))} onAddNote={handleAddNote} onDeleteNote={handleDeleteNote} isDarkMode={isDarkMode} />;
      case 'dashboard':
      default:
        return (
          <div className="space-y-6">
            <DashboardStats stats={stats} isDarkMode={isDarkMode} />
            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <div className={`rounded-[24px] border border-white/10 bg-zinc-900/70 p-5 shadow-[0_0_35px_rgba(128,0,32,0.16)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:scale-[1.01] hover:border-rose-900/40 hover:shadow-[0_0_25px_rgba(128,0,32,0.35)] ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                <h3 className="text-lg font-semibold">Course progress</h3>
                <div className="mt-4 space-y-3">
                  {courses.map((course) => (
                    <div key={course.id}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span>{course.name}</span>
                        <span>{stats.courseProgresses[course.id] ?? 0}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-zinc-800/80">
                        <div className="h-2 rounded-full bg-gradient-to-r from-[#800020] via-[#a61d3d] to-[#53111f]" style={{ width: `${stats.courseProgresses[course.id] ?? 0}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={`rounded-[24px] border border-white/10 bg-zinc-900/70 p-5 shadow-[0_0_35px_rgba(128,0,32,0.16)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:scale-[1.01] hover:border-rose-900/40 hover:shadow-[0_0_20px_rgba(128,0,32,0.6)] ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                <h3 className="text-lg font-semibold">Latest notes</h3>
                <div className="mt-4 space-y-3">
                  {notes.slice(0, 3).map((note) => (
                    <div key={note.id} className={`rounded-2xl border border-white/10 bg-black/40 p-3 backdrop-blur-sm transition-all duration-300 ease-in-out hover:border-rose-900/40 hover:shadow-[0_0_15px_rgba(128,0,32,0.25)] ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                      <p className="font-semibold">{note.title}</p>
                      <p className="mt-1 text-sm opacity-70">{note.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(128,0,32,0.24),_transparent_35%),linear-gradient(135deg,_#050505_0%,_#09090b_45%,_#12070b_100%)] transition-colors duration-300 ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col md:flex-row">
        <Sidebar activeSection={activeSection} onSelect={setActiveSection} isDarkMode={isDarkMode} sidebarOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          <header className={`rounded-[28px] border border-rose-900/30 bg-gradient-to-br from-[#14070a] via-[#1d0e13] to-[#260d14] p-4 shadow-[0_0_50px_rgba(128,0,32,0.18)] backdrop-blur-xl sm:p-6 ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setSidebarOpen(true)} className="rounded-2xl border border-white/10 bg-black/40 p-2 text-sm text-slate-100 transition-all duration-300 hover:scale-105 hover:border-rose-900/40 hover:shadow-[0_0_15px_rgba(128,0,32,0.6)] md:hidden">☰</button>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-rose-300">University Planner</p>
                  <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Keep your semester organized</h1>
                </div>
              </div>
              <button type="button" onClick={() => setIsDarkMode((current) => !current)} className={`rounded-2xl border border-rose-900/30 bg-black/40 px-4 py-2 text-sm font-medium text-slate-100 transition-all duration-300 ease-in-out hover:scale-[1.02] hover:border-rose-700/50 hover:shadow-[0_0_15px_rgba(128,0,32,0.6)] ${isDarkMode ? '' : 'text-slate-200'}`}>
                {isDarkMode ? '☀️ Light mode' : '🌙 Dark mode'}
              </button>
            </div>
          </header>

          <main className="mt-6">{renderContent()}</main>
        </div>
      </div>
    </div>
  );
}
