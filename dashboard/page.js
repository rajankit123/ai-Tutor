import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <i className="fas fa-graduation-cap"></i>
          <span>AI Tutor</span>
        </div>
        <nav className="nav-menu">
          <Link href="/dashboard" className="nav-item active">
            <i className="fas fa-home"></i>
            <span>Home</span>
          </Link>
          <Link href="/subjects" className="nav-item">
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
        {/* Top Bar */}
        <header className="top-bar">
          <div className="student-info">
            <h2>Welcome back, Alex!</h2>
            <p>Ready to learn something new today?</p>
          </div>
          <div className="student-stats">
            <div className="points-badge">
              <i className="fas fa-star"></i>
              <span>1,250 Points</span>
            </div>
            <div className="badges">
              <i className="fas fa-medal" title="Math Master"></i>
              <i className="fas fa-trophy" title="Quick Learner"></i>
              <i className="fas fa-fire" title="Streak Master"></i>
            </div>
          </div>
        </header>

        {/* Chat Area */}
        <div className="chat-area" id="chatArea">
          <div className="message ai-message">
            <div className="message-bubble">
              <p>Hi Alex! I'm your AI tutor. What would you like to learn today?</p>
              <span className="timestamp">Just now</span>
            </div>
          </div>
        </div>

        {/* Ask Question Box */}
        <div className="question-input">
          <div className="input-container">
            <textarea id="questionInput" placeholder="Ask me anything..." rows="2"></textarea>
            <div className="input-actions">
              <button className="mic-btn" id="micBtn">
                <i className="fas fa-microphone"></i>
              </button>
              <button className="send-btn" id="sendBtn">
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}