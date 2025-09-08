import Link from "next/link";

export default function SubjectsPage() {
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <i className="fas fa-graduation-cap"></i>
          <span>AI Tutor</span>
        </div>
        <nav className="nav-menu">
          <Link href="/dashboard" className="nav-item">
            <i className="fas fa-home"></i>
            <span>Home</span>
          </Link>
          <Link href="/subjects" className="nav-item active">
            <i className="fas fa-book-open"></i>
            <span>Subjects</span>
          </Link>
          <Link href="/history" className="nav-item">
            <i className="fas fa-history"></i>
            <span>History</span>
          </Link>
          <Link href="/saved" className="nav-item">
            <i className="fas fa-bookmark"></i>
            <span>Saved</span>
          </Link>
          <Link href="/profile" className="nav-item">
            <i className="fas fa-user"></i>
            <span>Profile</span>
          </Link>
          <button className="nav-item logout">
            <i className="fas fa-sign-out-alt"></i>
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="page-header">
          <h1>Choose Your Subject</h1>
          <p>Select a subject to start learning with AI assistance</p>
        </header>

        <div className="subjects-grid">
          <div className="subject-card math">
            <div className="subject-icon">
              <i className="fas fa-calculator"></i>
            </div>
            <h3>Math</h3>
            <p>Algebra, Geometry, Calculus</p>
            <Link href="/dashboard" className="ask-btn">Ask a Question</Link>
          </div>

          <div className="subject-card science">
            <div className="subject-icon">
              <i className="fas fa-flask"></i>
            </div>
            <h3>Science</h3>
            <p>Physics, Chemistry, Biology</p>
            <Link href="/dashboard" className="ask-btn">Ask a Question</Link>
          </div>

          <div className="subject-card english">
            <div className="subject-icon">
              <i className="fas fa-book"></i>
            </div>
            <h3>English</h3>
            <p>Grammar, Literature, Writing</p>
            <Link href="/dashboard" className="ask-btn">Ask a Question</Link>
          </div>

          <div className="subject-card coding">
            <div className="subject-icon">
              <i className="fas fa-code"></i>
            </div>
            <h3>Coding</h3>
            <p>Python, JavaScript, HTML/CSS</p>
            <Link href="/dashboard" className="ask-btn">Ask a Question</Link>
          </div>

          <div className="subject-card general">
            <div className="subject-icon">
              <i className="fas fa-lightbulb"></i>
            </div>
            <h3>General Knowledge</h3>
            <p>History, Geography, Current Events</p>
            <Link href="/dashboard" className="ask-btn">Ask a Question</Link>
          </div>
        </div>
      </main>
    </div>
  );
}