import React, { useState, useEffect } from 'react';
export default function App() {
  const STORAGE_KEY = 'university-planner-tasks';
  const NOTES_STORAGE_KEY = 'university-planner-notes';
  const [activeTab, setActiveTab] = useState('DASHBOARD');
  const [isDarkMode, setIsDarkMode] = useState(true); 
  const [gpaGlow, setGpaGlow] = useState(false); 

  const normalizeTask = (task) => ({
    ...task,
    stage: task.stage === 'BACKLOG' ? 'TO_DO' : task.stage === 'PRODUCTION' ? 'IN_PROGRESS' : task.stage === 'LIVE' ? 'COMPLETED' : task.stage,
    date: task.date || '',
  });

  // Interactive Kanban Ticket System State
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved).map(normalizeTask) : [
        { id: 1, text: 'Interface Architecture Audit', stage: 'TO_DO', date: '2026-09-15' },
        { id: 2, text: 'Database Compilation Sync', stage: 'IN_PROGRESS', date: '2026-10-02' },
        { id: 3, text: 'Frontend Integration Metric', stage: 'COMPLETED', date: '2026-11-01' },
      ];
    } catch (error) {
      return [
        { id: 1, text: 'Interface Architecture Audit', stage: 'TO_DO', date: '2026-09-15' },
        { id: 2, text: 'Database Compilation Sync', stage: 'IN_PROGRESS', date: '2026-10-02' },
        { id: 3, text: 'Frontend Integration Metric', stage: 'COMPLETED', date: '2026-11-01' },
      ];
    }
  });
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('');
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      return [];
    }
  });
  const [newNoteText, setNewNoteText] = useState('');

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.stage === 'COMPLETED').length;
  const pendingTasks = totalTasks - completedTasks;
  const examDate = new Date('2026-12-15T00:00:00');
  const today = new Date();
  const examCountdownDays = Math.max(0, Math.ceil((examDate - today) / (1000 * 60 * 60 * 24)));

  // Premium Deep Burgundy & Carbon Theme Color Palette
  const theme = {
    bg: isDarkMode ? '#020203' : '#f8fafc',
    cardBg: isDarkMode ? 'rgba(12, 2, 6, 0.95)' : '#ffffff',
    burgundyStrong: '#8b0022', 
    burgundyDark: '#4a000b',   
    textMain: isDarkMode ? '#f8fafc' : '#0f172a',
    textSub: isDarkMode ? '#94a3b8' : '#64748b',
    headerBg: isDarkMode ? 'rgba(8, 1, 4, 0.98)' : '#ffffff',
    sectionTitleColor: isDarkMode ? '#ffffff' : '#1e293b' 
  };

  const moveTask = (id) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        if (task.stage === 'TO_DO') return { ...task, stage: 'IN_PROGRESS' };
        if (task.stage === 'IN_PROGRESS') return { ...task, stage: 'COMPLETED' };
        return { ...task, stage: 'TO_DO' };
      }
      return task;
    }));
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    setTasks((prevTasks) => [...prevTasks, {
      id: Date.now(),
      text: newTaskText.trim(),
      stage: 'TO_DO',
      date: newTaskDate,
    }] );
    setNewTaskText('');
    setNewTaskDate('');
  };

  const addNote = (e) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    setNotes((prevNotes) => [...prevNotes, { id: Date.now(), text: newNoteText.trim() }]);
    setNewNoteText('');
  };

  const deleteNote = (id) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const s = {
    body: {
      minHeight: '100vh',
      backgroundColor: theme.bg,
      color: theme.textMain,
      fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif", 
      padding: '45px',
      overflowX: 'hidden',
      letterSpacing: '0.5px',
      transition: 'all 0.3s ease'
    },
    // Giant Header Container with Crazy Animated Pulse Class Applied
    header: {
      background: theme.headerBg,
      backdropFilter: 'blur(25px)',
      borderRadius: '16px',
      border: `2.5px solid ${theme.burgundyStrong}`, 
      padding: '40px 50px', 
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '45px',
    },
    titleContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px', 
      alignItems: 'flex-start'
    },
    title: {
      fontSize: '38px', 
      fontWeight: '900',
      lineHeight: '1.2', 
      margin: 0,
      color: theme.textMain,
      letterSpacing: '2px',
    },
    subtitle: {
      margin: 0,
      color: theme.burgundyStrong, 
      fontSize: '12px', 
      fontWeight: '800', 
      letterSpacing: '3px'
    },
    card: {
      background: theme.cardBg,
      borderRadius: '12px',
      border: `2.5px solid ${theme.burgundyStrong}`, 
      padding: '25px 30px', 
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
    },
    gpaCard: {
      background: theme.cardBg,
      borderRadius: '12px',
      border: `2.5px solid ${theme.burgundyStrong}`, 
      padding: '25px 30px', 
      position: 'relative',
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
    },
    glowNumber: {
      color: theme.textMain,
      fontSize: '44px', 
      fontWeight: '900',
      margin: '10px 0 5px',
      fontFamily: "'JetBrains Mono', monospace",
      letterSpacing: '-1px',
    },
    btn: (active) => ({
      padding: '12px 28px',
      borderRadius: '8px',
      border: active ? `2px solid ${theme.burgundyStrong}` : `1px solid ${isDarkMode ? 'rgba(74, 0, 11, 0.6)' : '#cbd5e1'}`,
      cursor: 'pointer',
      fontWeight: '800',
      fontSize: '12px',
      letterSpacing: '1.5px',
      transition: 'all 0.2s ease',
      background: active ? `linear-gradient(135deg, ${theme.burgundyDark}, ${theme.burgundyStrong})` : 'transparent',
      color: active ? '#FFFFFF' : theme.textSub,
      marginLeft: '15px'
    }),
    themeBtn: {
      padding: '12px 26px',
      borderRadius: '30px',
      border: `2px solid ${theme.burgundyStrong}`,
      background: isDarkMode ? 'rgba(139,0,34,0.05)' : theme.burgundyDark,
      color: '#FFFFFF',
      fontWeight: '800',
      fontSize: '12px',
      cursor: 'pointer',
      letterSpacing: '1px',
      marginRight: '20px',
      transition: 'all 0.3s ease'
    },
    sectionDivider: {
      gridColumn: '1 / -1',
      marginTop: '35px',
      marginBottom: '20px',
      textAlign: 'center'
    },
    sectionTitle: {
      fontSize: '15px',
      fontWeight: '900',
      color: theme.sectionTitleColor,
      letterSpacing: '4px',
      margin: '0',
      textTransform: 'uppercase',
      opacity: '0.95'
    },
    kanbanColumn: {
      background: isDarkMode ? 'rgba(8, 2, 4, 0.4)' : '#ffffff', 
      borderRadius: '16px',
      padding: '25px',
      border: `2.5px solid ${theme.burgundyStrong}`, 
      minHeight: '450px',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    }
  };

  return (
    <div style={s.body}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800;900&family=Inter:wght@500;600;700&family=JetBrains+Mono:wght@700&display=swap');

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* 🚨 THE CRAZY PULSING & BREATHING ANIMATION (رايح وجاي وبيبرق لوحده) */
        @keyframes cyberPulse {
          0% {
            box-shadow: 0 0 15px rgba(139, 0, 34, 0.3), inset 0 0 10px rgba(74, 0, 11, 0.2);
            border-color: #8b0022;
          }
          50% {
            box-shadow: 0 0 45px rgba(139, 0, 34, 0.85), inset 0 0 25px rgba(139, 0, 34, 0.5);
            border-color: #ff1a4d; /* Shifting to a violent burning burgundy */
          }
          100% {
            box-shadow: 0 0 15px rgba(139, 0, 34, 0.3), inset 0 0 10px rgba(74, 0, 11, 0.2);
            border-color: #8b0022;
          }
        }

        /* Continuous text neon breathing for numbers */
        @keyframes textNeon {
          0% { text-shadow: 0 0 10px rgba(139, 0, 34, 0.5); }
          50% { text-shadow: 0 0 30px rgba(255, 26, 77, 0.9), 0 0 10px #8b0022; }
          100% { text-shadow: 0 0 10px rgba(139, 0, 34, 0.5); }
        }

        /* Apply the continuous crazy pulse to all essential panels automatically */
        .crazy-pulse-panel {
          animation: cyberPulse 2.5s infinite ease-in-out;
        }

        .crazy-text-glow {
          animation: textNeon 2.5s infinite ease-in-out;
        }

        .cyber-panel { position: relative; }
        .cyber-panel::after {
          content: ""; position: absolute; top: 0; left: -150%; width: 50%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.15), transparent);
          transform: skewX(-25deg);
        }
        .cyber-panel:hover::after { left: 150%; transition: all 0.75s ease-in-out; }
        
        .cyber-panel:active, .clickable-element:active { transform: scale(0.98) translateY(1px) !important; }

        .cyber-panel:hover {
          transform: translateY(-3px);
          box-shadow: 0 0 50px rgba(255, 26, 77, 0.9) !important;
        }
      `}</style>

      {/* 🏛️ HEADER COMPONENT (Pulsing and Glowing continuously) */}
      <header style={s.header} className="cyber-panel crazy-pulse-panel">
        <div style={s.titleContainer}>
          <h1 style={s.title}>UNIVERSITY // PLANNER</h1>
          <p style={s.subtitle}>ACADEMIC MANAGEMENT DASHBOARD</p>
        </div>
        <div style={{display: 'flex', alignItems: 'center'}}>
          <button style={s.themeBtn} className="clickable-element" onClick={() => setIsDarkMode(!isDarkMode)}>
            {isDarkMode ? "⚡ LIGHT MODE" : "🌙 DARK MODE"}
          </button>
          <button className="clickable-element" style={s.btn(activeTab === 'DASHBOARD')} onClick={() => setActiveTab('DASHBOARD')}>DASHBOARD</button>
          <button className="clickable-element" style={s.btn(activeTab === 'KANBAN')} onClick={() => setActiveTab('KANBAN')}>ACADEMIC BOARD</button>
          <button className="clickable-element" style={s.btn(activeTab === 'NOTES')} onClick={() => setActiveTab('NOTES')}>NOTES</button>
        </div>
      </header>

      {/* 📊 DASHBOARD TAB */}
      {activeTab === 'DASHBOARD' && (
        <div style={{animation: 'fadeIn 0.4s ease-out'}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '25px'}}>
            
            <div style={s.gpaCard} className="cyber-panel crazy-pulse-panel" onClick={() => setGpaGlow(!gpaGlow)}>
              <span style={{fontSize: '11px', color: theme.textSub, fontWeight: '700', letterSpacing: '1px'}}>METRIC // GPA_SCORE</span>
              <h2 style={s.glowNumber} className="crazy-text-glow">3.95</h2>
              <div style={{width: '100%', height: '4px', background: isDarkMode ? '#111' : '#e2e8f0', marginTop: '12px'}}>
                <div style={{width: '95%', height: '100%', background: `linear-gradient(90deg, ${theme.burgundyDark}, ${theme.burgundyStrong})`}}></div>
              </div>
              <small style={{color: theme.burgundyStrong, fontSize: '10px', fontWeight: '700', display: 'block', marginTop: '8px'}}>{gpaGlow ? "⚡ MAXIMUM GLOW MODE ACTIVE" : "💡 CLICK TO INJECT GLOW"}</small>
            </div>

            <div style={s.card} className="cyber-panel crazy-pulse-panel">
              <span style={{fontSize: '11px', color: theme.textSub, fontWeight: '700', letterSpacing: '1px'}}>ACADEMIC // TOTAL_TASKS</span>
              <h2 style={s.glowNumber} className="crazy-text-glow">{tasks.length}</h2>
              <p style={{fontSize: '11px', color: theme.textSub, margin: '10px 0 0', fontWeight: '600'}}>Total academic assignments</p>
            </div>

            <div style={s.card} className="cyber-panel crazy-pulse-panel">
              <span style={{fontSize: '11px', color: theme.textSub, fontWeight: '700', letterSpacing: '1px'}}>ACADEMIC // COMPLETED_TASKS</span>
              <h2 style={{...s.glowNumber, fontSize: '36px'}} className="crazy-text-glow">{completedTasks.toString().padStart(2, '0')}</h2>
              <p style={{fontSize: '11px', color: theme.burgundyStrong, margin: '10px 0 0', fontWeight: '700'}}>Finished study items</p>
            </div>

            <div style={s.card} className="cyber-panel crazy-pulse-panel">
              <span style={{fontSize: '11px', color: theme.textSub, fontWeight: '700', letterSpacing: '1px'}}>ACADEMIC // UPCOMING_TASKS</span>
              <h2 style={{...s.glowNumber, fontSize: '36px'}} className="crazy-text-glow">{pendingTasks.toString().padStart(2, '0')}</h2>
              <p style={{fontSize: '11px', color: theme.burgundyStrong, margin: '10px 0 0', fontWeight: '700'}}>Pending academic work</p>
            </div>

            <div style={s.card} className="cyber-panel crazy-pulse-panel">
              <span style={{fontSize: '11px', color: theme.textSub, fontWeight: '700', letterSpacing: '1px'}}>ACADEMIC // EXAM_COUNTDOWN</span>
              <h2 style={{...s.glowNumber, fontSize: '36px'}} className="crazy-text-glow">{examCountdownDays}</h2>
              <p style={{fontSize: '11px', color: theme.textSub, margin: '10px 0 0', fontWeight: '600'}}>Days until final exam</p>
            </div>

            <div style={s.card} className="cyber-panel crazy-pulse-panel">
              <span style={{fontSize: '11px', color: theme.textSub, fontWeight: '700', letterSpacing: '1px'}}>TIME // ACADEMIC_CLOCK</span>
              <h2 style={{...s.glowNumber, fontSize: '36px'}} className="crazy-text-glow">{new Date().toLocaleTimeString()}</h2>
              <p style={{fontSize: '11px', color: theme.textSub, margin: '10px 0 0', fontWeight: '600'}}>Real-time schedule</p>
            </div>

            {/* Title Divider */}
            <div style={s.sectionDivider}>
              <h3 style={s.sectionTitle}>// ANALYTICS & LIVE THREAT ENGINE //</h3>
            </div>

            <div style={{...s.card, background: isDarkMode ? 'rgba(10, 2, 4, 0.5)' : '#ffffff'}} className="cyber-panel crazy-pulse-panel">
               <h3 style={{fontSize: '13px', color: theme.textMain, fontWeight: '700', marginBottom: '12px'}}>STUDY PERFORMANCE INDEX</h3>
               <div style={{height: '140px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', background: isDarkMode ? 'rgba(0,0,0,0.5)' : '#f8fafc', border: `2px solid ${isDarkMode ? 'rgba(139,0,34,0.2)' : '#e2e8f0'}`, padding: '10px', borderRadius: '4px'}}>
                 {[55, 78, 65, 92, 84, 100].map((h, i) => (
                   <div key={i} style={{width: '28px', height: `${h}%`, background: `linear-gradient(to top, ${theme.burgundyDark}, ${theme.burgundyStrong})`}} />
                 ))}
               </div>
            </div>

            <div style={{...s.card, background: isDarkMode ? 'rgba(10, 2, 4, 0.5)' : '#ffffff'}} className="cyber-panel crazy-pulse-panel">
               <h3 style={{fontSize: '13px', color: theme.textMain, fontWeight: '700', marginBottom: '15px'}}>ACADEMIC ALERTS</h3>
               <div style={{padding: '10px 12px', background: isDarkMode ? 'rgba(139, 0, 34, 0.06)' : '#fff1f2', border: `1px solid ${theme.burgundyStrong}`, borderRadius: '4px', marginBottom: '8px'}}>
                 <p style={{margin: 0, fontSize: '11px', fontWeight: '700', color: theme.textMain}}>COURSE LOAD WARNING</p>
               </div>
               <div style={{padding: '10px 12px', background: isDarkMode ? 'rgba(0, 0, 0, 0.4)' : '#f8fafc', border: `2px solid ${isDarkMode ? 'rgba(255,255,255,0.05)' : '#e2e8f0'}`, borderRadius: '4px'}}>
                 <p style={{margin: 0, fontSize: '11px', fontWeight: '700', color: theme.textSub}}>STUDY PROGRESS NOTE</p>
               </div>
            </div>

          </div>
        </div>
      )}

      {/* 📋 PIPELINES TAB */}
      {activeTab === 'KANBAN' && (
        <div style={{animation: 'fadeIn 0.4s ease-out'}}>
          
          <form onSubmit={addTask} style={{marginBottom: '25px', display: 'flex', gap: '15px', flexWrap: 'wrap'}}>
            <input 
              type="text" 
              placeholder="+ Add a new study task..." 
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              style={{flex: '2 1 320px', padding: '12px 20px', borderRadius: '8px', border: `2px solid ${theme.burgundyStrong}`, background: isDarkMode ? '#000' : '#fff', color: theme.textMain, fontWeight: '600'}}
            />
            <input
              type="date"
              value={newTaskDate}
              onChange={(e) => setNewTaskDate(e.target.value)}
              style={{flex: '1 1 180px', padding: '12px 20px', borderRadius: '8px', border: `2px solid ${theme.burgundyStrong}`, background: isDarkMode ? '#000' : '#fff', color: theme.textMain, fontWeight: '600'}}
            />
            <button type="submit" style={{...s.btn(true), margin: 0}}>ADD TASK</button>
          </form>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px'}}>
            {['TO_DO', 'IN_PROGRESS', 'COMPLETED'].map((stage) => (
              <div key={stage} style={s.kanbanColumn} className="crazy-pulse-panel">
                <h4 style={{textAlign: 'center', fontSize: '13px', color: stage === 'TO_DO' ? theme.textSub : theme.burgundyStrong, marginBottom: '10px', fontWeight: '900', letterSpacing: '2px'}}>
                  // STAGE_{stage} //
                </h4>
                
                {tasks.filter(t => t.stage === stage).map((task) => (
                  <div 
                    key={task.id} 
                    onClick={() => moveTask(task.id)}
                    style={{
                      background: isDarkMode ? 'rgba(15, 3, 7, 0.9)' : '#ffffff', 
                      borderRadius: '8px', 
                      padding: '20px', 
                      border: `2px solid ${isDarkMode ? 'rgba(139, 0, 34, 0.4)' : '#cbd5e1'}`,
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }} 
                    className="cyber-panel"
                    title="Click to advance stage"
                  >
                     <p style={{margin: 0, fontSize: '13px', fontWeight: '700', color: theme.textMain}}>{task.text}</p>
                     {task.date && (
                       <p style={{margin: '10px 0 0', fontSize: '11px', color: theme.textSub, fontWeight: '600'}}>Due: {new Date(task.date).toLocaleDateString()}</p>
                     )}
                     <small style={{display: 'block', marginTop: '10px', color: theme.textSub, fontSize: '10px', fontWeight: '600'}}>⚡ CLICK TO ADVANCE STAGE</small>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 📝 NOTES TAB */}
      {activeTab === 'NOTES' && (
        <div style={{animation: 'fadeIn 0.4s ease-out'}}>
          <form onSubmit={addNote} style={{marginBottom: '25px', display: 'flex', gap: '15px', flexWrap: 'wrap'}}>
            <input
              type="text"
              placeholder="+ Add a new note..."
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              style={{flex: '1 1 320px', padding: '12px 20px', borderRadius: '8px', border: `2px solid ${theme.burgundyStrong}`, background: isDarkMode ? '#000' : '#fff', color: theme.textMain, fontWeight: '600'}}
            />
            <button type="submit" style={{...s.btn(true), margin: 0}}>ADD NOTE</button>
          </form>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px'}}>
            {notes.length ? notes.map((note) => (
              <div key={note.id} style={s.kanbanColumn} className="cyber-panel crazy-pulse-panel">
                <p style={{margin: 0, fontSize: '13px', color: theme.textMain, fontWeight: '700'}}>{note.text}</p>
                <button
                  onClick={() => deleteNote(note.id)}
                  style={{
                    padding: '10px 15px',
                    borderRadius: '8px',
                    border: `2px solid ${theme.burgundyStrong}`,
                    background: 'transparent',
                    color: theme.textSub,
                    fontWeight: '700',
                    cursor: 'pointer',
                    alignSelf: 'flex-start'
                  }}
                >DELETE</button>
              </div>
            )) : (
              <div style={s.card} className="cyber-panel crazy-pulse-panel">
                <p style={{margin: 0, fontSize: '13px', color: theme.textSub, fontWeight: '700'}}>No notes yet. Add quick study reminders here.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}