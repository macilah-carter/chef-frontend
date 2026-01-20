import React from "react";
import "./login.css";
import { LuCookingPot } from "react-icons/lu";
import { MdAccessTimeFilled } from "react-icons/md";
import { IoPerson } from "react-icons/io5";
import { PiChefHatFill } from "react-icons/pi";
import { FaGoogle } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

export default function Login() {
  return (
    <section className="login min-h-screen bg-gradient-to-br from-orange-200 via-orange-100 to-stone-150">
      <div className="login-container ">
        <div className="left-side">
          <h1 className="text-5xl font-bold mb-4">
            Welcome Back to{" "}
            <span className="highlight text-orange-400">ChefConnect</span>
          </h1>
          <p className="text-xl mb-8">
            Sign in to continue your culinary journey and connect with amazing
            chefs.
          </p>
          <img
            className="login-image"
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
            alt="Login Image"
          />
          <div className="bottom-features">
            <div className="feature-item">
              <div className="feature-icon bg-secondary/10">
                <MdAccessTimeFilled size={25} color="#FF5722" />
              </div>
              <div>
                <h3 className="featured-text">Discover New Recipes</h3>
                <p className="featured-text-p">Explore a world of culinary.</p>
              </div>
            </div>
            <div className="feature-item ">
              <div className="feature-icon bg-secondary/10">
                <LuCookingPot size={25} color="#FF5722" />
              </div>
              <div>
                <h3 className="featured-text">Discover New Recipes</h3>
                <p className="featured-text-p">Explore a world of culinary.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="login-form right-side">
          <h1 className="text-2xl font-bold mb-2 mt-2">Sign In</h1>
          <p className="mb-4">Enter your credentials to access your account</p>
          <form className="form">
            <div className="role-selection">
              <div className="client">
                <IoPerson size={20} color="#FF5722" />
                <h4>Client</h4>
                <p style={{ fontSize: "12px" }}>Looking for a chef</p>
              </div>
              <div className="client">
                <PiChefHatFill size={20} color="#FF5722" />
                <h4>Chef</h4>
                <p style={{ fontSize: "12px" }}>Offering services</p>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="username">Email</label>
              <input
                type="email"
                id="username"
                name="username"
                required
                placeholder="Enter your Email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                required
                placeholder="Enter your password"
              />
            </div>
            <div className="remember-me">
              <div>
                <input type="checkbox" id="remember" name="remember" />
                <label htmlFor="remember" className="ml-2">
                  Remember Me
                </label>
              </div>
              <button className="forgot-password text-amber-600">
                Forgot Password?
              </button>
            </div>
            <button className="btn" type="submit">
              Login
            </button>

            <div className="flex items-center my-4">
              <hr className="flex-grow border-t border-gray-300" />
              <span className="mx-2 text-gray-500">or continue with</span>
              <hr className="flex-grow border-t border-gray-300" />
            </div>
            <div className="social-login">
              <button className="social-btn google"><FaGoogle color="red" className="mr-4"/>  Google</button>
              <button className="social-btn facebook"><FaFacebook color="blue" className="mr-4 "/> Facebook</button>
            </div>
            <p className="signup-link">
              Don't have an account? <a className="text-amber-500" href="/signup">Sign Up</a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
