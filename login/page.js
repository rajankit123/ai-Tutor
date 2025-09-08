import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="logo">
          <i className="fas fa-graduation-cap"></i>
          <span>AI Tutor</span>
        </div>
        
        <h2>Login to Your Account</h2>
        
        <form className="auth-form" id="loginForm">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required />
          </div>
          
          <button type="submit" className="btn-primary">Login</button>
          
          <div className="divider">
            <span>or</span>
          </div>
          
          <button type="button" className="btn-google">
            <i className="fab fa-google"></i>
            Login with Google
          </button>
        </form>
        
        <p className="auth-link">
          Don't have an account? <Link href="/signup">Sign up</Link><br />
          <Link href="/home">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
}