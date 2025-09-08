import Link from "next/link";

export default function ProfilePage() {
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
          <Link href="/history" className="nav-item">
            <i className="fas fa-history"></i>
            <span>History</span>
          </Link>
          <Link href="/saved" className="nav-item">
            <i className="fas fa-bookmark"></i>
            <span>Saved</span>
          </Link>
          <Link href="/profile" className="nav-item active">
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
          <h1>My Profile</h1>
        </header>

        <div className="profile-layout">
          {/* Profile Info Card */}
          <div className="profile-card">
            <div className="profile-avatar">
              <img src="https://via.placeholder.com/120/4f46e5/ffffff?text=A" alt="Profile Picture" id="profilePic" />
              <button className="edit-avatar">
                <i className="fas fa-camera"></i>
              </button>
            </div>
            <div className="profile-info">
              <h2>Alex Johnson</h2>
              <p className="grade">Grade 10 • Lincoln High School</p>
              <div className="profile-stats">
                <div className="stat">
                  <span className="stat-number">1,250</span>
                  <span className="stat-label">Points</span>
                </div>
                <div className="stat">
                  <span className="stat-number">47</span>
                  <span className="stat-label">Questions Asked</span>
                </div>
                <div className="stat">
                  <span className="stat-number">12</span>
                  <span className="stat-label">Days Streak</span>
                </div>
              </div>
            </div>
          </div>

          {/* Badges & Achievements */}
          <div className="achievements-card">
            <h3>Badges & Achievements</h3>
            <div className="badges-grid">
              <div className="badge earned">
                <i className="fas fa-medal"></i>
                <span>Math Master</span>
              </div>
              <div className="badge earned">
                <i className="fas fa-trophy"></i>
                <span>Quick Learner</span>
              </div>
              <div className="badge earned">
                <i className="fas fa-fire"></i>
                <span>Streak Master</span>
              </div>
              <div className="badge">
                <i className="fas fa-star"></i>
                <span>Science Expert</span>
              </div>
              <div className="badge">
                <i className="fas fa-code"></i>
                <span>Code Ninja</span>
              </div>
              <div className="badge">
                <i className="fas fa-book"></i>
                <span>Literature Lover</span>
              </div>
            </div>
          </div>

          {/* Saved Answers */}
          <div className="saved-answers-card">
            <h3>Saved Answers</h3>
            <div className="saved-list">
              <div className="saved-item">
                <div className="saved-content">
                  <h4>What is the quadratic formula?</h4>
                  <span className="subject math">Math</span>
                </div>
                <span className="saved-date">2 hours ago</span>
              </div>
              <div className="saved-item">
                <div className="saved-content">
                  <h4>What are Shakespeare's main themes?</h4>
                  <span className="subject english">English</span>
                </div>
                <span className="saved-date">3 days ago</span>
              </div>
              <div className="saved-item">
                <div className="saved-content">
                  <h4>Explain Newton's laws of motion</h4>
                  <span className="subject science">Science</span>
                </div>
                <span className="saved-date">1 week ago</span>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="settings-card">
            <h3>Settings</h3>
            <div className="settings-list">
              <div className="setting-item">
                <div className="setting-info">
                  <i className="fas fa-lock"></i>
                  <span>Change Password</span>
                </div>
                <button className="setting-btn">Change</button>
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <i className="fas fa-bell"></i>
                  <span>Notifications</span>
                </div>
                <label className="toggle">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <i className="fas fa-moon"></i>
                  <span>Dark Mode</span>
                </div>
                <label className="toggle">
                  <input type="checkbox" id="darkModeToggle" />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <i className="fas fa-volume-up"></i>
                  <span>Sound Effects</span>
                </div>
                <label className="toggle">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}