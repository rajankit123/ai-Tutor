import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <i className="fas fa-graduation-cap"></i>
            <span>AI Tutor</span>
          </div>
          <div className="header-right">
            <div className="points-badge">
              <i className="fas fa-star"></i>
              <span id="points">1,250</span>
            </div>
            <div className="badges">
              <i className="fas fa-medal" title="Math Master"></i>
              <i className="fas fa-trophy" title="Quick Learner"></i>
            </div>
            <div className="notifications">
              <i className="fas fa-bell"></i>
              <span className="notification-dot"></span>
            </div>
            <div className="profile">
              <i className="fas fa-user-circle"></i>
            </div>
          </div>
        </div>
      </header>

      <div className="main-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <h3>Subjects</h3>
          <div className="subject-categories">
            <div className="category active" data-subject="math">
              <i className="fas fa-calculator"></i>
              <span>Math</span>
            </div>
            <div className="category" data-subject="science">
              <i className="fas fa-flask"></i>
              <span>Science</span>
            </div>
            <div className="category" data-subject="english">
              <i className="fas fa-book"></i>
              <span>English</span>
            </div>
            <div className="category" data-subject="coding">
              <i className="fas fa-code"></i>
              <span>Coding</span>
            </div>
            <div className="category" data-subject="general">
              <i className="fas fa-lightbulb"></i>
              <span>General Knowledge</span>
            </div>
          </div>

          <div className="history-panel">
            <h3>Recent Questions</h3>
            <div className="history-list">
              <div className="history-item">
                <span>What is photosynthesis?</span>
                <small>2 hours ago</small>
              </div>
              <div className="history-item">
                <span>Solve: 2x + 5 = 15</span>
                <small>Yesterday</small>
              </div>
              <div className="history-item">
                <span>Explain Python loops</span>
                <small>2 days ago</small>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {/* Question Input */}
          <div className="question-input-container">
            <div className="input-card">
              <h2>Ask Your Question</h2>
              <div className="input-group">
                <textarea id="questionInput" placeholder="Type your question here..." rows="3"></textarea>
                <div className="input-actions">
                  <button className="mic-btn" id="micBtn">
                    <i className="fas fa-microphone"></i>
                  </button>
                  <button className="submit-btn" id="submitBtn">
                    <i className="fas fa-paper-plane"></i>
                    Ask
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="chat-container" id="chatContainer">
            <div className="message user-message">
              <div className="message-content">
                <p>What is the quadratic formula?</p>
                <span className="timestamp">2:30 PM</span>
              </div>
            </div>
            
            <div className="message ai-message">
              <div className="message-content">
                <p>The quadratic formula is: <strong>x = (-b ± √(b² - 4ac)) / 2a</strong></p>
                <p>It's used to solve quadratic equations of the form ax² + bx + c = 0.</p>
                <span className="timestamp">2:31 PM</span>
                <div className="message-actions">
                  <button className="action-btn">
                    <i className="fas fa-list-ol"></i>
                    Explain Step by Step
                  </button>
                  <button className="action-btn">
                    <i className="fas fa-lightbulb"></i>
                    Give an Example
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

      {/* Footer */}
      <footer className="footer">
        <div className="footer-links">
          <Link href="/dashboard" className="footer-link active">
            <i className="fas fa-home"></i>
            <span>Home</span>
          </Link>
          <Link href="/subjects" className="footer-link">
            <i className="fas fa-book-open"></i>
            <span>Subjects</span>
          </Link>
          <Link href="/saved" className="footer-link">
            <i className="fas fa-bookmark"></i>
            <span>Saved</span>
          </Link>
          <Link href="/profile" className="footer-link">
            <i className="fas fa-user"></i>
            <span>Profile</span>
          </Link>
          <Link href="/help" className="footer-link">
            <i className="fas fa-question-circle"></i>
            <span>Help</span>
          </Link>
        </div>
      </footer>
    </>
  );
}