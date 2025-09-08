import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <i className="fas fa-graduation-cap"></i>
            <span>AI Tutor</span>
          </div>
          <div className="nav-links">
            <Link href="/home" className="nav-link active">Home</Link>
            <Link href="/about" className="nav-link">About</Link>
            <Link href="/features" className="nav-link">Features</Link>
            <Link href="/login" className="nav-link">Login</Link>
            <Link href="/signup" className="btn-signup">Sign Up</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Your Personal AI Tutor</h1>
          <p>Ask any question, get instant answers, learn step by step</p>
          
          <div className="search-container">
            <div className="search-box">
              <input type="text" placeholder="Ask me anything..." id="heroSearch" />
              <button className="mic-btn">
                <i className="fas fa-microphone"></i>
              </button>
              <button className="ask-btn">
                <i className="fas fa-paper-plane"></i>
                Ask
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="container">
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-bolt"></i>
              </div>
              <h3>Instant Answers</h3>
              <p>Get immediate responses to your questions with AI-powered intelligence</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-list-ol"></i>
              </div>
              <h3>Step by Step Explanations</h3>
              <p>Break down complex problems into easy-to-understand steps</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-book-open"></i>
              </div>
              <h3>Learn Any Subject</h3>
              <p>From math to science, coding to literature - we cover it all</p>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="subjects">
        <div className="container">
          <h2>Popular Subjects</h2>
          <div className="subjects-grid">
            <div className="subject-card">
              <div className="subject-icon">
                <i className="fas fa-calculator"></i>
              </div>
              <h3>Math</h3>
              <p>Algebra, Geometry, Calculus</p>
            </div>
            <div className="subject-card">
              <div className="subject-icon">
                <i className="fas fa-flask"></i>
              </div>
              <h3>Science</h3>
              <p>Physics, Chemistry, Biology</p>
            </div>
            <div className="subject-card">
              <div className="subject-icon">
                <i className="fas fa-book"></i>
              </div>
              <h3>English</h3>
              <p>Grammar, Literature, Writing</p>
            </div>
            <div className="subject-card">
              <div className="subject-icon">
                <i className="fas fa-code"></i>
              </div>
              <h3>Coding</h3>
              <p>Python, JavaScript, HTML/CSS</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2>What Students Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <p>"AI Tutor helped me understand calculus concepts I struggled with for months!"</p>
              <div className="student-info">
                <strong>Sarah M.</strong>
                <span>Grade 12</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <p>"The step-by-step explanations make learning so much easier. Highly recommend!"</p>
              <div className="student-info">
                <strong>Alex K.</strong>
                <span>Grade 10</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <p>"Perfect for coding help! Got me through my programming assignments."</p>
              <div className="student-info">
                <strong>Mike R.</strong>
                <span>College</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <i className="fas fa-graduation-cap"></i>
              <span>AI Tutor</span>
            </div>
            <div className="footer-links">
              <Link href="/about">About</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/help">Help</Link>
              <Link href="/dashboard">Dashboard</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}