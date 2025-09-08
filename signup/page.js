import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="logo">
          <i className="fas fa-graduation-cap"></i>
          <span>AI Tutor</span>
        </div>
        
        <h2>Create Your Account</h2>
        
        <form className="auth-form" id="signupForm">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input type="password" id="confirmPassword" name="confirmPassword" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="grade">Select Class/Grade (Optional)</label>
            <select id="grade" name="grade">
              <option value="">Choose your grade</option>
              <option value="elementary">Elementary (K-5)</option>
              <option value="middle">Middle School (6-8)</option>
              <option value="high">High School (9-12)</option>
              <option value="college">College/University</option>
              <option value="adult">Adult Learner</option>
            </select>
          </div>
          
          <button type="submit" className="btn-primary">Sign Up</button>
          
          <div className="divider">
            <span>or</span>
          </div>
          
          <button type="button" className="btn-google">
            <i className="fab fa-google"></i>
            Continue with Google
          </button>
        </form>
        
        <p className="auth-link">
          Already have an account? <Link href="/login">Login</Link><br />
          <Link href="/home">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
}