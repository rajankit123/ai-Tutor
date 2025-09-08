import Link from "next/link";

export default function HistoryPage() {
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
          <Link href="/subjects" className="nav-item">
            <i className="fas fa-book-open"></i>
            <span>Subjects</span>
          </Link>
          <Link href="/history" className="nav-item active">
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
          <h1>Question History</h1>
          <div className="search-bar">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search your questions..." id="searchInput" />
          </div>
        </header>

        <div className="history-layout">
          {/* Questions List */}
          <div className="questions-list">
            <div className="question-item active">
              <div className="question-content">
                <h4>What is the quadratic formula?</h4>
                <div className="question-meta">
                  <span className="subject math">Math</span>
                  <span className="date">2 hours ago</span>
                </div>
              </div>
              <div className="question-actions">
                <button className="star-btn starred">
                  <i className="fas fa-star"></i>
                </button>
              </div>
            </div>

            <div className="question-item">
              <div className="question-content">
                <h4>Explain photosynthesis process</h4>
                <div className="question-meta">
                  <span className="subject science">Science</span>
                  <span className="date">Yesterday</span>
                </div>
              </div>
              <div className="question-actions">
                <button className="star-btn">
                  <i className="far fa-star"></i>
                </button>
              </div>
            </div>

            <div className="question-item">
              <div className="question-content">
                <h4>How do Python loops work?</h4>
                <div className="question-meta">
                  <span className="subject coding">Coding</span>
                  <span className="date">2 days ago</span>
                </div>
              </div>
              <div className="question-actions">
                <button className="star-btn">
                  <i className="far fa-star"></i>
                </button>
              </div>
            </div>

            <div className="question-item">
              <div className="question-content">
                <h4>What are Shakespeare's main themes?</h4>
                <div className="question-meta">
                  <span className="subject english">English</span>
                  <span className="date">3 days ago</span>
                </div>
              </div>
              <div className="question-actions">
                <button className="star-btn starred">
                  <i className="fas fa-star"></i>
                </button>
              </div>
            </div>
          </div>

          {/* Answer Panel */}
          <div className="answer-panel">
            <div className="answer-content" id="answerContent">
              <div className="question-header">
                <h3>What is the quadratic formula?</h3>
                <span className="subject-tag math">Math</span>
              </div>
              <div className="answer-text">
                <p>The quadratic formula is: <strong>x = (-b ± √(b² - 4ac)) / 2a</strong></p>
                <p>It's used to solve quadratic equations of the form ax² + bx + c = 0, where:</p>
                <ul>
                  <li>a, b, and c are coefficients</li>
                  <li>x represents the variable</li>
                  <li>The ± symbol means there are usually two solutions</li>
                </ul>
              </div>
              <div className="answer-actions">
                <button className="action-btn">
                  <i className="fas fa-list-ol"></i>
                  Explain Step by Step
                </button>
                <button className="action-btn">
                  <i className="fas fa-lightbulb"></i>
                  Give Example
                </button>
                <button className="action-btn">
                  <i className="fas fa-compress-alt"></i>
                  Simplify
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}