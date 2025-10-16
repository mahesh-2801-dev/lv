// AboutUs.js
import React from 'react';

const AboutUs = () => {
  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            About <span className="text-blue-600">LearnVibe</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're revolutionizing the way people learn by combining cutting-edge technology 
            with proven educational methodologies to create personalized learning experiences.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-blue-50 rounded-2xl p-8">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
              <span className="text-white text-2xl">🎯</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To make quality education accessible to everyone, everywhere. We believe that 
              learning should be engaging, personalized, and available at your fingertips, 
              breaking down traditional barriers to education.
            </p>
          </div>
          
          <div className="bg-purple-50 rounded-2xl p-8">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mb-6">
              <span className="text-white text-2xl">🔮</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To create a world where anyone can learn anything, anytime. We envision a 
              future where personalized learning paths help individuals achieve their full 
              potential, regardless of their background or circumstances.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                LearnVibe was born from a simple observation: traditional education systems 
                often fail to cater to individual learning styles and paces. Our founders, 
                passionate educators and technologists, came together to build a platform 
                that adapts to you - not the other way around.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Since our inception, we've helped over 50,000 students discover the joy of 
                learning through our innovative platform. Our AI-powered system creates 
                personalized learning journeys that make education engaging and effective.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
              <div className="text-center">
                <div className="text-6xl mb-4">🚀</div>
                <h3 className="text-2xl font-bold mb-4">Started in 2023</h3>
                <p className="opacity-90">
                  From a small team with big dreams to serving thousands of learners worldwide
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-2xl">💡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-600">
                We constantly push boundaries to create better learning experiences through technology.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 text-2xl">❤️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Empathy</h3>
              <p className="text-gray-600">
                We understand that every learner is unique and deserves personalized attention.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 text-2xl">🌍</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Accessibility</h3>
              <p className="text-gray-600">
                We believe quality education should be available to everyone, everywhere.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-600 text-xl">👨‍💼</span>
              </div>
              <h3 className="font-bold text-gray-900">John Smith</h3>
              <p className="text-gray-600 text-sm">CEO & Founder</p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-600 text-xl">👩‍💻</span>
              </div>
              <h3 className="font-bold text-gray-900">Sarah Chen</h3>
              <p className="text-gray-600 text-sm">CTO</p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-600 text-xl">👨‍🏫</span>
              </div>
              <h3 className="font-bold text-gray-900">Dr. Mike Johnson</h3>
              <p className="text-gray-600 text-sm">Head of Education</p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-600 text-xl">👩‍🎨</span>
              </div>
              <h3 className="font-bold text-gray-900">Emma Davis</h3>
              <p className="text-gray-600 text-sm">Product Designer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;