import React from "react";
import { Link } from "react-router-dom";
import Footer from "../../components/footer/Footer";
import './Signup.css';

const Signup = () => {
  return (
    <div>
      <div className="signup-page">
        {/* Formes décoratives supplémentaires */}
        <div className="decorative-shape shape1"></div>
        <div className="decorative-shape shape2"></div>
        <div className="decorative-shape shape3"></div>
        <div className="decorative-shape shape4"></div>
        <div className="decorative-shape shape5"></div>
        <div className="decorative-shape shape6"></div>

        <div className="signup-wrapper">
          <div className="signup-image">
            <img src="/images/Mobile login-rafiki.png" alt="Signup Illustration" />
          </div>

          <div className="signup-container">
            <h2 className="signup-title">CREATE ACCOUNT</h2>
            <p className="signup-subtitle">Join us today! Fill in your details below.</p>

            <div className="form-container">
              <div className="form-group">
                <input type="text" placeholder="First Name" className="signup-input" />
                <input type="text" placeholder="Last Name" className="signup-input" />
              </div>
              <input type="email" placeholder="Email Address" className="signup-input" />
              <input type="password" placeholder="Password" className="signup-input" />
              <input type="password" placeholder="Confirm Password" className="signup-input" />
              <input type="tel" placeholder="Phone Number" className="signup-input" />
              <input type="date" placeholder="Date of Birth" className="signup-input" />
              <div className="form-group">
                <select className="signup-input">
                  <option value="" disabled selected>Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="remember-me">
                <input type="checkbox" id="remember-me" />
                <label htmlFor="remember-me">Remember me</label>
              </div>
            </div>

            <button className="signup-button">Sign Up</button>

            <div className="signup-links">
              <span>Already have an account? </span>
              <Link to="/compte" className="create-account">Login here</Link>
            </div>

            <div className="signup-divider">
              <div className="divider-line"></div>
              <p className="divider-text">Or sign up with</p>
              <div className="divider-line"></div>
            </div>

            <button className="social-signup-button google-signup">
              <img src="/images/Search_GSA.original.png" alt="Google" className="social-icon" />
              Sign Up with Google
            </button>

            <button className="social-signup-button facebook-signup">
              <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" alt="Facebook" className="social-icon" />
              Sign Up with Facebook
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Signup;
