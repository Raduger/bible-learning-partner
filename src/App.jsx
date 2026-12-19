import { useMemo, useState } from "react";
import {
  BookOpen, LayoutDashboard, Users, ClipboardList, BookMarked, Settings,
  Bell, Search, Plus, ChevronRight, CircleHelp, GraduationCap, CheckCircle2,
  Clock3, Menu, X, Sparkles, ShieldCheck, BookText, ArrowUpRight
} from "lucide-react";

const initialLessons = [
  { id: 1, title: "The qualities of a good friend", reference: "Proverbs 17:17; 18:24", group: "All learners", status: "Published", questions: 8, progress: "75%" },
  { id: 2, title: "Learning from Jesus’ example", reference: "1 Peter 2:21", group: "Group A", status: "Draft", questions: 6, progress: "—" },
  { id: 3, title: "Finding comfort in the Scriptures", reference: "Romans 15:4", group: "Individual study", status: "Published", questions: 10, progress: "60%" }
];

const nav = [
  ["Overview", LayoutDashboard],
  ["Learners", Users],
  ["Lessons", BookOpen],
  ["Assignments", ClipboardList],
  ["Bible library", BookMarked]
];

function App() {
  const [active, setActive] = useState("Overview");
  const [role, setRole] = useState("Teacher");
  const [lessons, setLessons] = useState(initialLessons);
  const [showCreate, setShowCreate] = useState(false);
  const [lessonTitle, setLessonTitle] = useState("");
  const [passage, setPassage] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [notice, setNotice] = useState("");

  const published = useMemo(() => lessons.filter(x => x.status === "Published").length, [lessons]);

  function createLesson(e) {
    e.preventDefault();
    if (!lessonTitle.trim() || !passage.trim()) return;
    setLessons([{ id: Date.now(), title: lessonTitle.trim(), reference: passage.trim(), group: "Not assigned", status: "Draft", questions: 0, progress: "—" }, ...lessons]);
    setLessonTitle(""); setPassage(""); setShowCreate(false); setActive("Lessons");
    setNotice("Draft lesson created. Add the authorized Bible text and review all teaching content before publishing.");
    setTimeout(() => setNotice(""), 6000);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><BookOpen size={23}/></div>
          <div><strong>Bible Learning</strong><span>PARTNER</span></div>
          <button className="mobile-close" onClick={() => setMobileNav(false)} aria-label="Close menu"><X/></button>
        </div>
        <div className="workspace-label">TEACHING WORKSPACE</div>
        <nav>
          {nav.map(([label, Icon]) => (
            <button key={label} className={`nav-item ${active === label ? "selected" : ""}`} onClick={() => {setActive(label); setMobileNav(false);}}>
              <Icon size={18}/><span>{label}</span>{label === "Lessons" && <small>{lessons.length}</small>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={18}/></div><strong>Learning with purpose</strong><p>Keep every lesson clear, accurate and rooted in the Scriptures.</p></div>
          <button className="nav-item" onClick={() => setNotice("Settings will be added in a later development stage.")}><Settings size={18}/><span>Settings</span></button>
          <div className="profile"><div className="avatar">T</div><div><strong>Teacher account</strong><span>Administrator</span></div><ChevronRight size={16}/></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu/></button>
          <div className="breadcrumb">Workspace <ChevronRight size={14}/> <strong>{active}</strong></div>
          <div className="top-actions">
            <div className="role-switch"><span>View as</span><select value={role} onChange={e => setRole(e.target.value)}><option>Teacher</option><option>Learner preview</option></select></div>
            <button className="icon-button" aria-label="Notifications" onClick={() => setNotice("You’re all caught up.")}><Bell size={18}/></button>
            <div className="avatar top-avatar">T</div>
          </div>
        </header>

        <div className="content">
          {notice && <div className="notice"><CheckCircle2 size={17}/>{notice}<button onClick={() => setNotice("")}><X size={16}/></button></div>}
          {active === "Overview" ? (
            <>
              <div className="welcome-row">
                <div><div className="eyebrow">YOUR TEACHING SPACE</div><h1>Good day, Teacher</h1><p>Prepare meaningful Bible lessons and support each learner’s progress.</p></div>
                <button className="primary-button" onClick={() => setShowCreate(true)}><Plus size={17}/> Create a lesson</button>
              </div>
              <section className="hero">
                <div className="hero-copy"><div className="hero-tag"><Sparkles size={14}/> A thoughtful way to study</div><h2>Help every learner<br/>grow in Bible knowledge.</h2><p>Build clear lessons, ask meaningful questions and keep the Scriptures at the centre of every discussion.</p><button className="hero-button" onClick={() => setActive("Lessons")}>Explore your lessons <ArrowUpRight size={16}/></button></div>
                <div className="hero-art"><div className="sun"></div><div className="book-illustration"><BookOpen size={104} strokeWidth={1.1}/></div><div className="art-leaf leaf-one"></div><div className="art-leaf leaf-two"></div></div>
              </section>
              <div className="section-heading"><div><h2>Teaching overview</h2><p>A quick look at your learning workspace.</p></div><span className="period-label">ALL TIME</span></div>
              <div className="stats-grid">
                <Stat icon={<Users/>} label="Learners" value="0" note="Invite your first learners" tint="mint"/>
                <Stat icon={<BookOpen/>} label="Total lessons" value={lessons.length} note={`${published} published`} tint="peach"/>
                <Stat icon={<ClipboardList/>} label="Assignments" value="0" note="No assignments yet" tint="lavender"/>
                <Stat icon={<GraduationCap/>} label="Completion rate" value="—" note="Available after submissions" tint="sand"/>
              </div>
              <div className="lower-grid">
                <section className="panel lessons-panel">
                  <div className="panel-heading"><div><h3>Recent lessons</h3><p>Continue preparing your teaching material.</p></div><button className="text-button" onClick={() => setActive("Lessons")}>View all <ChevronRight size={15}/></button></div>
                  <LessonRows lessons={lessons.slice(0,3)} onOpen={() => setActive("Lessons")}/>
                </section>
                <section className="panel start-panel">
                  <div className="start-icon"><ShieldCheck size={22}/></div><h3>Teacher review comes first</h3><p>AI-assisted questions will remain drafts until you check their wording, answers and supporting Bible references.</p><div className="review-line"><CheckCircle2 size={16}/> Teacher approval required</div>
                </section>
              </div>
            </>
          ) : active === "Lessons" ? (
            <>
              <div className="welcome-row"><div><div className="eyebrow">TEACHING MATERIAL</div><h1>Your lessons</h1><p>Create, review and organise Bible study lessons.</p></div><button className="primary-button" onClick={() => setShowCreate(true)}><Plus size={17}/> Create a lesson</button></div>
              <section className="panel full-panel"><div className="panel-heading"><div><h3>All lessons</h3><p>{lessons.length} lesson drafts and published lessons</p></div><div className="search-box"><Search size={16}/><input placeholder="Search lessons" aria-label="Search lessons"/></div></div><LessonRows lessons={lessons} onOpen={() => setNotice("Lesson editor is the next development milestone.")}/></section>
            </>
          ) : (
            <>
              <div className="welcome-row"><div><div className="eyebrow">WORKSPACE</div><h1>{active}</h1><p>This section is planned for the next development stage.</p></div></div>
              <section className="panel placeholder"><div className="placeholder-icon"><BookText size={28}/></div><h3>{active} management is coming next</h3><p>The first prototype is in place. We will connect secure accounts and build this section step by step.</p><button className="secondary-button" onClick={() => setActive("Overview")}>Return to overview</button></section>
            </>
          )}
          <footer>© 2026 Bible Learning Partner <span>Built for thoughtful Bible learning</span></footer>
        </div>
      </main>

      {showCreate && <div className="modal-backdrop" onMouseDown={e => {if(e.target === e.currentTarget) setShowCreate(false);}}><form className="modal" onSubmit={createLesson}><div className="modal-top"><div><div className="eyebrow">NEW TEACHING MATERIAL</div><h2>Create a lesson</h2></div><button type="button" className="icon-button" onClick={() => setShowCreate(false)} aria-label="Close"><X/></button></div><p className="modal-intro">Start with a clear title and the Bible passage you plan to study.</p><label>Lesson title<input required value={lessonTitle} onChange={e => setLessonTitle(e.target.value)} placeholder="e.g. Showing love to others"/></label><label>Bible reference<input required value={passage} onChange={e => setPassage(e.target.value)} placeholder="e.g. John 13:34, 35"/></label><div className="source-note"><ShieldCheck size={17}/><span>Use the New World Translation – Study Edition as the selected Bible source. Add only text you are authorised to use. All generated questions must be checked before learners see them.</span></div><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowCreate(false)}>Cancel</button><button className="primary-button" type="submit">Save as draft <ChevronRight size={16}/></button></div></form></div>}
    </div>
  );
}

function Stat({icon,label,value,note,tint}) {
  return <div className="stat-card"><div className={`stat-icon ${tint}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>;
}
function LessonRows({lessons,onOpen}) {
  return <div className="lesson-list">{lessons.map(lesson => <button className="lesson-row" key={lesson.id} onClick={onOpen}><div className="lesson-book"><BookOpen size={19}/></div><div className="lesson-info"><strong>{lesson.title}</strong><span>{lesson.reference} · {lesson.questions} questions</span></div><span className={`status ${lesson.status.toLowerCase()}`}>{lesson.status}</span><ChevronRight className="row-chevron" size={17}/></button>)}</div>;
}
export default App;