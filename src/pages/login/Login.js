import React from "react";
import './Login.css';
import { Link } from 'react-router-dom';
import Footer from "../../components/footer/Footer";


const Login = () => {
  return (
    <div>
    <div className="login-page">
      {/* Formes décoratives supplémentaires */}
      <div className="decorative-shape shape1"></div>
      <div className="decorative-shape shape2"></div>
      <div className="decorative-shape shape3"></div>

      <div className="login-container">
        <div className="login-box">
          <h2 className="login-title">LOGIN</h2>
          <input type="text" placeholder="Username" className="login-input" />
          <input type="password" placeholder="Password" className="login-input" />
          <button className="login-button">Login Now</button>

          <div className="login-links">
            <a href="#" className="forgot-password">Forgot Password?</a>
            <span> | </span>
            <Link to="/signup" className="create-account">Create an Account</Link>
            </div>

          <div className="login-divider">
            <div className="divider-line"></div>
            <p className="divider-text">Login with Others</p>
            <div className="divider-line"></div>
          </div>

          <button className="social-login-button google-login">
          <img src="/images/Search_GSA.original.png" alt="Google" className="social-icon" />
            Login with Google
          </button>

          <button className="social-login-button facebook-login">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
              alt="Facebook"
              className="social-icon"
            />
            Login with Facebook
          </button>
        </div>
        <div className="login-image">
          <img src="/images/login.jpg" alt="Login Illustration" />
        </div>
      </div>
    </div>
    <Footer />
    </div>
  );
};

export default Login;
