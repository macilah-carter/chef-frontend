import React, { useState } from "react";
import "./signUp.css";
import { LuCircleUser, LuCookingPot } from "react-icons/lu";
import { MdAccessTimeFilled } from "react-icons/md";
import { IoPerson } from "react-icons/io5";
import { PiChefHatFill } from "react-icons/pi";
import { FaGoogle } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../redux/slices/authSlice";


export default function SignUp() {
  const dispatch = useDispatch();
  const {loading, error} = useSelector((state) => state.auth);
    const [formData, setFormData] = useState({
        email: '',
        username: '',
        first_name: '',
        last_name: '',
        phone_number: '',
        password: '',
        role: ''

    })
  const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    dispatch(registerUser(formData));
    console.log(formData);
  }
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
        <div className="login-form right-side overflow-y-auto">
          <h1 className="text-2xl font-bold mb-2 mt-2">Sign In</h1>
          <p className="mb-4">Enter your credentials to access your account</p>
          <form className="form" onSubmit={handleSubmit}>
            <div className="role-selection">
              <div className={`${formData.role === "client" ? "active" : "client"}`} onClick={(e) => setFormData({...formData, role: "client"})}>
                <IoPerson size={20} color="#FF5722" />
                <h4>Client</h4>
                <p style={{ fontSize: "12px" }}>Looking for a chef</p>
              </div>
              <div className={`${formData.role === "chef" ? "active" : "client"}`} onClick={(e) => setFormData({...formData, role: "chef"})}>
                <PiChefHatFill size={20} color="#FF5722" />
                <h4>Chef</h4>
                <p style={{ fontSize: "12px" }}>Offering services</p>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="Enter your Email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
                <label htmlFor="username">Full Name</label>
                <input
                    type="text"
                    id="username"
                    name="username"
                    required
                    placeholder="Enter your full name"
                    value={formData.username}
                    onChange={handleChange}
                    />

            </div>

            <div className="form-group">
                <label htmlFor="first_name">First Name</label>
                <input
                    type="text"
                    id="first_name"
                    name="first_name"
                    required
                    placeholder="Enter your first name"
                    value={formData.first_name}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label htmlFor="last_name">Last Name</label>
                <input
                    type="text"
                    id="last_name"
                    name="last_name"
                    required
                    placeholder="Enter your last name"
                    value={formData.last_name}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label htmlFor="phone_number">Phone Number</label>
                <input
                    type="tel"
                    id="phone_number"
                    name="phone_number"
                    required
                    placeholder="Enter your phone number"
                    value={formData.phone_number}
                    onChange={handleChange}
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
                value={formData.password}
                onChange={handleChange}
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
            <button className="btn" type="submit" disabled={loading}>
              {loading ? <AiOutlineLoading3Quarters /> : 'Sign Up'}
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
              Already have an account? <a className="text-amber-500" href="/login">Log In</a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
