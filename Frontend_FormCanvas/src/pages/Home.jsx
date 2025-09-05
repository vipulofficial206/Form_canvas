import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen p-2 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500">
    {/* Hero Section with Gradient Background */}
    <div className="text-center space-y-6 mb-16  p-12 rounded-lg  animate__animated animate__fadeIn animate__delay-1s">
      <h1 className="text-5xl font-extrabold text-black">
        Welcome to FormCanva
      </h1>
      <p className="text-xl text-white max-w-2xl mx-auto">
        Create, share, and manage your forms seamlessly. Whether you're collecting feedback, conducting surveys, or gathering data, FormCanvas makes the process easy and intuitive.
      </p>
      <div className="flex justify-center gap-6 animate__animated animate__fadeIn animate__delay-2s">
        <Link to="/login">
          <button className="px-8 py-4 bg-blue-600 text-white rounded-lg transform transition-transform duration-300 hover:scale-105 hover:bg-blue-700 shadow-lg hover:shadow-2xl">
            Login
          </button>
        </Link>
        <Link to="/register">
          <button className="px-8 py-4 bg-green-600 text-white rounded-lg transform transition-transform duration-300 hover:scale-105 hover:bg-green-700 shadow-lg hover:shadow-2xl">
            Sign Up
          </button>
        </Link>
      </div>
    </div>

    {/* Features Section with Hover Color Transitions */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-screen-lg mx-auto mb-16">
      <div className="p-6 bg-gradient-to-r from-blue-300 via-blue-400 to-blue-500 rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:shadow-xl hover:shadow-blue-400 animate__animated animate__fadeIn animate__delay-3s">
        <h3 className="text-2xl font-semibold text-white mb-4">Create Forms in Minutes</h3>
        <p className="text-white">
          FormCanvas lets you design forms effortlessly using an intuitive interface. Drag-and-drop features make creating forms faster than ever.
        </p>
      </div>
      <div className="p-6 bg-gradient-to-r from-green-300 via-green-400 to-green-500 rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-green-500 hover:to-green-600 hover:shadow-xl hover:shadow-green-400 animate__animated animate__fadeIn animate__delay-4s">
        <h3 className="text-2xl font-semibold text-white mb-4">Share with Ease</h3>
        <p className="text-white">
          Share your forms with anyone by simply generating a shareable link. Send it to anyone via email or social media!
        </p>
      </div>
      <div className="p-6 bg-gradient-to-r from-purple-300 via-purple-400 to-purple-500 rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-purple-500 hover:to-purple-600 hover:shadow-xl hover:shadow-purple-400 animate__animated animate__fadeIn animate__delay-5s">
        <h3 className="text-2xl font-semibold text-white mb-4">Analyze Results Instantly</h3>
        <p className="text-white">
          View your form responses in real-time with built-in analytics. Visualize your data in easy-to-read charts and graphs.
        </p>
      </div>
    </div>

    {/* Interactive Stats Section with Hover Effects */}
    <div className="flex justify-center items-center gap-12 mb-16 animate__animated animate__fadeIn animate__delay-6s">
      <div className="text-center">
        <h3 className="text-4xl font-bold text-black mb-2">10K+</h3>
        <p className="text-xl text-gray-700">Forms Created</p>
      </div>
      <div className="text-center">
        <h3 className="text-4xl font-bold text-black mb-2">5M+</h3>
        <p className="text-xl text-gray-700">Responses Collected</p>
      </div>
      <div className="text-center">
        <h3 className="text-4xl font-bold text-black mb-2">1M+</h3>
        <p className="text-xl text-gray-700">Users Worldwide</p>
      </div>
    </div>

    {/* Testimonials Section with Gradient Background */}
    <div className="p-9 rounded-lg mb-16 animate__animated animate__fadeIn animate__delay-7s">
      <h2 className="text-3xl font-bold text-center text-black mb-8">What Our Users Say</h2>
      <div className="flex gap-12 justify-center">
        <div className="text-center max-w-xs bg-fuchsia-400 rounded-2xl p-3 hover:scale-105 transition-transform duration-300">
          <p className="italic text-white mb-4">
            "FormCanvas made it so easy for us to collect feedback from our clients. It saved us hours of manual work!"
          </p>
          <p className="font-semibold text-white">Jane Doe</p>
          <p className="text-white">Marketing Manager</p>
        </div>
        <div className="text-center max-w-xs  bg-fuchsia-400 rounded-2xl p-3 hover:scale-105 transition-transform duration-300">
          <p className="italic text-white mb-4">
            "A fantastic platform to quickly create surveys for our internal teams. The real-time analytics are a game changer."
          </p>
          <p className="font-semibold text-white">John Smith</p>
          <p className="text-white">HR Specialist</p>
        </div>
      </div>
    </div>

    {/* Call to Action Section with Gradient Hover Effect */}
    <div className="text-center mb-12 animate__animated animate__fadeIn animate__delay-8s">
      <p className="text-xl text-black mb-4">
        Join thousands of professionals who trust FormCanvas for their form creation and data collection needs.
      </p>
      <Link to="/register">
        <button className="px-8 py-4 pt-3 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white rounded-lg transform transition-transform duration-300 hover:scale-105 hover:from-pink-600 hover:to-yellow-600 shadow-lg hover:shadow-2xl">
          Get Started Today
        </button>
      </Link>
    </div>
  </div>
  )
}

export default Home