import React from "react";
import { CiSearch } from "react-icons/ci";
import { GrPlan } from "react-icons/gr";
import { GiForkKnifeSpoon } from "react-icons/gi";

import "./home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const Navigate = useNavigate();
  return (
    <div className="home">
      <section className="header-section">
        <div className="logo flex">
          <div className="round-logo"></div>
          <h1 className="font-bold text-2xl">ChefConnect</h1>
        </div>
        <div className="nav-links flex">
          <a href="/chef" className="nav-link">
            Find Chefs
          </a>
          <a href="/how-it-works" className="nav-link">
            How It Works
          </a>
          <a href="/about" className="nav-link">
            About
          </a>
        </div>
        <div className="auth-buttons flex p-2 gap-2">
          <button
          className="login-btn"
          onClick={() => {
            Navigate('/login')
          }}
          >Login</button>
          <button 
          className="signup-btn bg-orange-500 text-white font-bold py-2 px-4 rounded"
          onClick={() => {
            Navigate('/signup')
          }}
          >
            Sign Up
          </button>
        </div>
      </section>

      <section className="h-[90vh] bg-gradient-to-r from-[#f9f2e8] to-[#f5ebe0] py-28">
        <div className="px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          {/* Left Content */}
          <div className="left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-brown-700 mb-6">
              Find Your Perfect <br /> Private Chef
            </h1>
            <p className="text-gray-600 text-lg mb-8">
              Connect with talented chefs for unforgettable dining experiences
              at home, events, and special occasions.
            </p>

            {/* Search Form */}
            <div className="bg-white shadow-md rounded-xl flex flex-col sm:flex-row items-center gap-3 p-3">
              <div className="flex items-center gap-2 flex-1">
                <span className="text-gray-400">📍</span>
                <input
                  type="text"
                  placeholder="Enter location"
                  className="w-full outline-none border p-2 rounded-md"
                />
              </div>
              <div className="flex items-center gap-2 flex-1">
                <span className="text-gray-400">🍴</span>
                <input
                  type="text"
                  placeholder="Cuisine or specialty"
                  className="w-full outline-none border p-2 rounded-md"
                />
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-medium transition">
                Search
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center right">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
              alt="Private Chef"
              className="rounded-2xl shadow-lg "
            />
          </div>
        </div>
      </section>

      <section className="features-section py-20 bg-white">
        <h1 className="text-center text-4xl font-bold mb-3 text-amber-800">
          How It Works
        </h1>
        <p className="text-center text-2xl text-gray-500">
          Simple steps to your perfect dining experience
        </p>
        <div className="features">
          <div className="features-div">
            <div className="icon light-brown">
              <CiSearch className="icon-child" />
            </div>

            <h2 className="text-amber-800 text-xl mb-2">1. Search & Browse</h2>
            <p className="text-center">
              Find chefs by location, cuisine type, or specialty. <br></br>
              Browse profiles and reviews.
            </p>
          </div>

          <div className="features-div">
            <div className="icon green">
              <GrPlan className="icon-child" />
            </div>

            <h2 className="text-amber-800 text-xl mb-2">2. Book & Plan</h2>
            <p className="text-center">
              Select your date, menu preferences, and send a booking request.
            </p>
          </div>

          <div className="features-div">
            <div className="icon brown">
              <GiForkKnifeSpoon className="icon-child" />
            </div>

            <h2 className="text-amber-800 text-xl mb-2">3. Enjoy</h2>
            <p className="text-center">
              Relax while your chef creates an amazing culinary experience.
            </p>
          </div>
        </div>
      </section>

      <section className="fchef">
        <div>
          <h1 className="featuredtext text-center text-4xl text-amber-600 font-extrabold">
            Featured Chefs
          </h1>
          <p className="text-center text-2xl text-gray-500 mb-7">
            Discover talented chefs in your area
          </p>
        </div>

        <div>
          {/* Cards */}
          <div className="cards">
            <div className="card">
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
                alt="Chef 1"
                className="card-img"
              />
              <span className="flex justify-between items-center ml-4 mr-4 mt-2 mb-1 text-2xl">
                <h2 className="card-name text-amber-800 font-bold">
                  Chef Maria
                </h2>
                <p>★ 4.9</p>
              </span>
              <p className="card-cuisine ml-4 mb-1 font-medium">
                Italian Cuisine
              </p>
              <span className="flex justify-between items-center ml-4 mr-4 mb-1">
                <p className="text-gray-400">15+ years experience</p>
                <p className="text-gray-400">Available this week</p>
              </span>

              <div className="flex justify-between items-center gap-3 ml-4 mr-4 mt-3">
                <p className="text-amber-800 font-bold">$80/Hour</p>
                <button className="bg-amber-800 hover:bg-orange-600 text-white px-6 py-2 rounded-md font-medium transition">
                  View Profile
                </button>
              </div>
            </div>

            <div className="card">
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
                alt="Chef 1"
                className="card-img"
              />
              <span className="flex justify-between items-center ml-4 mr-4 mt-2 mb-1 text-2xl">
                <h2 className="card-name text-amber-800 font-bold">
                  Chef Maria
                </h2>
                <p>★ 4.9</p>
              </span>
              <p className="card-cuisine ml-4 mb-1 font-medium">
                Italian Cuisine
              </p>
              <span className="flex justify-between items-center ml-4 mr-4 mb-1">
                <p className="text-gray-400">15+ years experience</p>
                <p className="text-gray-400">Available this week</p>
              </span>

              <div className="flex justify-between items-center gap-3 ml-4 mr-4 mt-3">
                <p className="text-amber-800 font-bold">$80/Hour</p>
                <button className="bg-amber-800 hover:bg-orange-600 text-white px-6 py-2 rounded-md font-medium transition">
                  View Profile
                </button>
              </div>
            </div>

            <div className="card">
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
                alt="Chef 1"
                className="card-img"
              />
              <span className="flex justify-between items-center ml-4 mr-4 mt-2 mb-1 text-2xl">
                <h2 className="card-name text-amber-800 font-bold">
                  Chef Maria
                </h2>
                <p>★ 4.9</p>
              </span>
              <p className="card-cuisine ml-4 mb-1 font-medium">
                Italian Cuisine
              </p>
              <span className="flex justify-between items-center ml-4 mr-4 mb-1">
                <p className="text-gray-400">15+ years experience</p>
                <p className="text-gray-400">Available this week</p>
              </span>

              <div className="flex justify-between items-center gap-3 ml-4 mr-4 mt-3">
                <p className="text-amber-800 font-bold">$80/Hour</p>
                <button className="bg-amber-800 hover:bg-orange-600 text-white px-6 py-2 rounded-md font-medium transition">
                  View Profile
                </button>
              </div>
            </div>
          </div>
        </div>

        <button className="morebtn see-more-btn bg-amber-800 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-medium transition block mx-auto mt-6 mb-9">
          See More Chefs
        </button>
      </section>

      <section className="footer">
  {/* Top CTA Section */}
  <div className="bg-amber-800 text-white py-16 px-6 text-center">
    <h1 className="text-4xl font-bold mb-4">
      Ready to Start Your Culinary Journey?
    </h1>
    <p className="text-xl mb-6">
      Join thousands of food lovers and professional chefs
    </p>
    <div className="flex justify-center gap-4">
      <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-md">
        Find a Chef
      </button>
      <button className="bg-white text-amber-800 font-bold py-3 px-6 rounded-md border border-gray-200 hover:bg-gray-100">
        Become a Chef
      </button>
    </div>
  </div>

  {/* Footer Links Section */}
  <div className="bg-gray-900 text-gray-400">
    <div className="footer-lower max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6 py-10">
      <div className="inner mb-4">
        <div className="flex items-center mb-2">
          <div className="lowerlogo"></div>
          <h1 className="text-white font-bold text-xl">ChefConnect</h1>
        </div>
        <p className="text-sm">
          Connecting food lovers with talented private chefs for unforgettable dining experiences.
        </p>
      </div>

      <div className="inner">
        <h3 className="text-white font-semibold mb-2">For Clients</h3>
        <a href="/chef" className="block hover:text-white">Find a Chef</a>
        <a href="/how-it-works" className="block hover:text-white">How It Works</a>
        <a href="/pricing" className="block hover:text-white">Pricing</a>
      </div>

      <div className="inner">
        <h3 className="text-white font-semibold mb-2">For Chefs</h3>
        <a href="/join-as-chef" className="block hover:text-white">Join as a Chef</a>
        <a href="/chef-resources" className="block hover:text-white">Chef Resources</a>
        <a href="/blog" className="block hover:text-white">Blog</a>
      </div>

      <div className="inner">
        <h3 className="text-white font-semibold mb-2">Support</h3>
        <a href="/help-center" className="block hover:text-white">Help Center</a>
        <a href="/contact-us" className="block hover:text-white">Contact Us</a>
        <a href="/terms-of-service" className="block hover:text-white">Terms of Service</a>
        <a href="/privacy-policy" className="block hover:text-white">Privacy Policy</a>
      </div>
    </div>

    {/* Copyright */}
    <div className="text-center text-sm text-gray-500 border-t border-gray-700 py-4">
      &copy; 2024 ChefConnect. All rights reserved.
    </div>
  </div>
</section>

    </div>
  );
}
