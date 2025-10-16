
// import React, { useState, useEffect } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { Menu, X, LogOut, LayoutDashboard, User } from 'lucide-react';
// import { toast } from 'react-toastify';

// const Home = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
  
//   // Navbar state
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [user, setUser] = useState(null);

//   // Function to check and update authentication status
//   const checkAuthStatus = () => {
//     const token = localStorage.getItem('token');
//     const userData = localStorage.getItem('user');
    
//     if (token && userData && userData !== 'undefined' && userData !== 'null') {
//       try {
//         const parsedUser = JSON.parse(userData);
//         setIsAuthenticated(true);
//         setUser(parsedUser);
//       } catch (error) {
//         console.error('Error parsing user data:', error);
//         // Clear corrupted data
//         localStorage.removeItem('token');
//         localStorage.removeItem('user');
//         setIsAuthenticated(false);
//         setUser(null);
//       }
//     } else {
//       setIsAuthenticated(false);
//       setUser(null);
//     }
//   };

//   // Check authentication status on component mount and route changes
//   useEffect(() => {
//     checkAuthStatus();
//   }, [location.pathname]);

//   // Navbar handlers
//   const handleLogin = () => {
//     navigate('/login');
//   };

//   const handleSignup = () => {
//     navigate('/signup');
//   };

//   const handleDashboard = () => {
//     navigate('/dashboard');
//   };

//   const handleProfile = () => {
//     navigate('/profile');
//   };

//   const handlePath = () => {
//     navigate('/path');
//   };

//   const handleLogout = async () => {
//     try {
//       const token = localStorage.getItem('token');
      
//       const response = await fetch('http://localhost:8000/api/auth/logout', {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (response.ok) {
//         // Clear local storage
//         localStorage.removeItem('token');
//         localStorage.removeItem('user');
        
//         // Update state
//         setIsAuthenticated(false);
//         setUser(null);
        
//         // Show success notification
//         toast.success('Logged out successfully!');
        
//         // Redirect to home
//         navigate('/');
//       } else {
//         toast.error('Logout failed. Please try again.');
//       }
//     } catch (error) {
//       console.error('Logout error:', error);
//       // Even if API fails, clear local data
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//       setIsAuthenticated(false);
//       setUser(null);
//       toast.success('Logged out successfully!');
//       navigate('/');
//     }
//   };

//   // Hero handlers
//   const handleGetStarted = () => {
//     // Check if user is already logged in
//     const token = localStorage.getItem('token');
//     if (token) {
//       // User is logged in, redirect to dashboard or courses
//       console.log('User already logged in, redirecting to dashboard');
//       navigate('/dashboard');
//     } else {
//       // User not logged in, redirect to signup
//       navigate('/signup');
//     }
//   };

//   const handleWatchDemo = () => {
//     // Connect to your demo functionality
//     console.log('Watch Demo button clicked');
//     // Example: open modal with demo video or navigate to demo page
//   };

//   const scrollToContact = () => {
//     const contactSection = document.getElementById('contact-section');
//     if (contactSection) {
//       contactSection.scrollIntoView({ behavior: 'smooth' });
//       setIsMobileMenuOpen(false); // Close mobile menu after clicking
//     }
//   };

//   const scrollToAbout = () => {
//     const aboutSection = document.getElementById('about-section');
//     if (aboutSection) {
//       aboutSection.scrollIntoView({ behavior: 'smooth' });
//       setIsMobileMenuOpen(false); // Close mobile menu after clicking
//     }
//   };

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//     setIsMobileMenuOpen(false); // Close mobile menu after clicking
//   };

//   // Contact form handler - NEW FUNCTION ADDED
//   const handleContactSubmit = async (e) => {
//     e.preventDefault();
    
//     const formData = new FormData(e.target);
//     const contactData = {
//       name: formData.get('name'),
//       email: formData.get('email'),
//       phone: formData.get('phone') || '',
//       subject: formData.get('subject'),
//       message: formData.get('message')
//     };

//     try {
//       // Show loading state
//       const submitButton = e.target.querySelector('button[type="submit"]');
//       const originalText = submitButton.textContent;
//       submitButton.textContent = 'Sending...';
//       submitButton.disabled = true;

//       const response = await fetch('http://localhost:8000/api/contact', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(contactData),
//       });

//       const result = await response.json();

//       if (response.ok && result.success) {
//         // Show success toast
//         toast.success(result.message || 'Message sent successfully!');
        
//         // Reset form
//         e.target.reset();
        
//         // Redirect to home page after 2 seconds
//         setTimeout(() => {
//           navigate('/');
//         }, 2000);
//       } else {
//         throw new Error(result.detail || result.message || 'Failed to send message');
//       }
//     } catch (error) {
//       console.error('Contact form error:', error);
//       toast.error(error.message || 'Failed to send message. Please try again.');
//     } finally {
//       // Reset button state
//       const submitButton = e.target.querySelector('button[type="submit"]');
//       submitButton.textContent = 'Send Message';
//       submitButton.disabled = false;
//     }
//   };

//   return (
//     <div>
//       {/* Integrated Navbar */}
//       <nav className="bg-gray-50 shadow-lg sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-16">
//             {/* Logo */}
//             <div className="flex items-center">
//               <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={scrollToTop}>
//                 <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
//                   <span className="text-white font-bold text-xl">LV</span>
//                 </div>
//                 <span className="text-2xl font-bold text-gray-800">LearnVibe</span>
//               </div>
//             </div>

//             {/* Desktop Navigation */}
//             <div className="hidden md:block">
//               <div className="ml-10 flex items-baseline space-x-4">
//                 {/* Authentication Buttons */}
//                 {isAuthenticated ? (
//                   <div className="flex items-center space-x-4">
//                     <span className="text-gray-700">Welcome, {user?.name}</span>
//                     <button
//                       onClick={handleDashboard}
//                       className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center space-x-2"
//                     >
//                       <LayoutDashboard size={16} />
//                       <span>Dashboard</span>
//                     </button>
//                     <button
//                       onClick={handleProfile}
//                       className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center space-x-2"
//                     >
//                       <User size={16} />
//                       <span>Profile</span>
//                     </button>
//                     <button
//                       onClick={handlePath}
//                       className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center space-x-2"
//                     >
//                       <User size={16} />
//                       <span>Path</span>
//                     </button>
                    
//                     {/* Navigation Links for all users - MOVED AFTER PATH BUTTON */}
//                     <button
//                       onClick={scrollToAbout}
//                       className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
//                     >
//                       About Us
//                     </button>
//                     <button
//                       onClick={scrollToContact}
//                       className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
//                     >
//                       Contact
//                     </button>

//                     <button
//                       onClick={handleLogout}
//                       className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center space-x-2"
//                     >
//                       <LogOut size={16} />
//                       <span>Logout</span>
//                     </button>
//                   </div>
//                 ) : (
//                   <>
//                     {/* Navigation Links for all users - MOVED BEFORE AUTH BUTTONS */}
//                     <button
//                       onClick={scrollToAbout}
//                       className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
//                     >
//                       About Us
//                     </button>
//                     <button
//                       onClick={scrollToContact}
//                       className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
//                     >
//                       Contact
//                     </button>

//                     <button
//                       onClick={handleLogin}
//                       className="bg-transparent hover:bg-blue-50 text-blue-600 font-semibold py-2 px-4 border border-blue-600 rounded-lg transition duration-300"
//                     >
//                       Login
//                     </button>
//                     <button
//                       onClick={handleSignup}
//                       className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
//                     >
//                       Sign Up
//                     </button>
//                   </>
//                 )}
//               </div>
//             </div>

//             {/* Mobile menu button */}
//             <div className="md:hidden">
//               <button
//                 onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//                 className="text-gray-700 hover:text-blue-600 focus:outline-none focus:text-blue-600"
//               >
//                 {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//               </button>
//             </div>
//           </div>

//           {/* Mobile Navigation */}
//           {isMobileMenuOpen && (
//             <div className="md:hidden">
//               <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50">
//                 {/* Authentication Buttons */}
//                 {isAuthenticated ? (
//                   <div className="space-y-2 pt-2 border-t border-gray-200">
//                     <div className="text-gray-700 px-4 py-2 font-medium">Welcome, {user?.name}</div>
//                     <button
//                       onClick={handleDashboard}
//                       className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center space-x-2"
//                     >
//                       <LayoutDashboard size={16} />
//                       <span>Dashboard</span>
//                     </button>
//                     <button
//                       onClick={handleProfile}
//                       className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center space-x-2"
//                     >
//                       <User size={16} />
//                       <span>Profile</span>
//                     </button>
//                     <button
//                       onClick={handlePath}
//                       className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center space-x-2"
//                     >
//                       <User size={16} />
//                       <span>Path</span>
//                     </button>
                    
//                     {/* Navigation Links for all users - MOVED AFTER PATH BUTTON */}
//                     <button
//                       onClick={scrollToAbout}
//                       className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
//                     >
//                       About Us
//                     </button>
//                     <button
//                       onClick={scrollToContact}
//                       className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
//                     >
//                       Contact
//                     </button>

//                     <button
//                       onClick={handleLogout}
//                       className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center space-x-2"
//                     >
//                       <LogOut size={16} />
//                       <span>Logout</span>
//                     </button>
//                   </div>
//                 ) : (
//                   <div className="space-y-2 pt-2 border-t border-gray-200">
//                     {/* Navigation Links for all users - MOVED BEFORE AUTH BUTTONS */}
//                     <button
//                       onClick={scrollToAbout}
//                       className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
//                     >
//                       About Us
//                     </button>
//                     <button
//                       onClick={scrollToContact}
//                       className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
//                     >
//                       Contact
//                     </button>

//                     <button
//                       onClick={handleLogin}
//                       className="w-full bg-transparent hover:bg-blue-50 text-blue-600 font-semibold py-2 px-4 border border-blue-600 rounded-lg transition duration-300"
//                     >
//                       Login
//                     </button>
//                     <button
//                       onClick={handleSignup}
//                       className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
//                     >
//                       Sign Up
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           )}
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <div className="bg-gradient-to-br from-blue-50 to-indigo-100">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
//           <div className="flex flex-col lg:flex-row items-center justify-between">
//             {/* Left side - Description */}
//             <div className="lg:w-1/2 mb-10 lg:mb-0">
//               <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
//                 Welcome to{' '}
//                 <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                   LearnVibe
//                 </span>
//               </h1>
              
//               <p className="text-xl text-gray-600 mb-8 leading-relaxed">
//                 Discover the future of learning with our innovative platform. 
//                 LearnVibe brings together cutting-edge technology and personalized 
//                 education to help you achieve your goals faster than ever before.
//               </p>
              
//               <div className="space-y-4 mb-8">
//                 <div className="flex items-center">
//                   <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
//                   <span className="text-gray-700">Interactive learning experiences</span>
//                 </div>
//                 <div className="flex items-center">
//                   <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
//                   <span className="text-gray-700">Personalized learning paths</span>
//                 </div>
//                 <div className="flex items-center">
//                   <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
//                   <span className="text-gray-700">Expert-curated content</span>
//                 </div>
//                 <div className="flex items-center">
//                   <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
//                   <span className="text-gray-700">24/7 learning support</span>
//                 </div>
//               </div>
              
//               <div className="flex flex-col sm:flex-row gap-4">
//                 <button
//                   onClick={handleGetStarted}
//                   className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
//                 >
//                   Start Learning Today
//                 </button>
//                 <button
//                   onClick={handleWatchDemo}
//                   className="bg-transparent hover:bg-white text-blue-600 font-semibold py-4 px-8 border-2 border-blue-600 rounded-xl text-lg transition duration-300 shadow-lg hover:shadow-xl"
//                 >
//                   Watch Demo
//                 </button>
//               </div>
              
//               <div className="mt-8 flex items-center space-x-6 text-sm text-gray-600">
//                 <div className="flex items-center">
//                   <span className="text-2xl mr-2">⭐</span>
//                   <span>4.9/5 rating from 10k+ students</span>
//                 </div>
//               </div>
//             </div>

//             {/* Right side - Logo */}
//             <div className="lg:w-1/2 flex justify-center lg:justify-end">
//               <div className="relative">
//                 <div className="w-80 h-80 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl transform rotate-3 hover:rotate-0 transition duration-500">
//                   <span className="text-white font-bold text-8xl">LV</span>
//                 </div>
                
//                 {/* Decorative elements */}
//                 <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg animate-bounce">
//                   <span className="text-yellow-900 font-bold text-2xl">✨</span>
//                 </div>
//                 <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 rounded-full flex items-center justify-center shadow-lg animate-pulse">
//                   <span className="text-green-900 font-bold text-xl">🚀</span>
//                 </div>
//                 <div className="absolute top-1/2 -left-8 w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center shadow-lg">
//                   <span className="text-pink-900 font-bold text-lg">💡</span>
//                 </div>
                
//                 {/* Floating stats */}
//                 <div className="absolute -top-8 left-1/4 bg-white rounded-lg shadow-lg p-3 transform -rotate-12">
//                   <div className="text-sm font-semibold text-gray-800">50k+</div>
//                   <div className="text-xs text-gray-600">Students</div>
//                 </div>
//                 <div className="absolute -bottom-8 right-1/4 bg-white rounded-lg shadow-lg p-3 transform rotate-12">
//                   <div className="text-sm font-semibold text-gray-800">1000+</div>
//                   <div className="text-xs text-gray-600">Courses</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         {/* Stats Section */}
//         <div className="bg-white py-16">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
//               <div>
//                 <div className="text-3xl font-bold text-blue-600">50k+</div>
//                 <div className="text-gray-600 mt-2">Active Students</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold text-purple-600">1000+</div>
//                 <div className="text-gray-600 mt-2">Expert Courses</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold text-indigo-600">95%</div>
//                 <div className="text-gray-600 mt-2">Success Rate</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold text-green-600">24/7</div>
//                 <div className="text-gray-600 mt-2">Support</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* About Us Section */}
//       <div id="about-section" className="bg-white py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           {/* Header Section */}
//           <div className="text-center mb-16">
//             <h1 className="text-5xl font-bold text-gray-900 mb-6">
//               About <span className="text-blue-600">LearnVibe</span>
//             </h1>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               We're revolutionizing the way people learn by combining cutting-edge technology 
//               with proven educational methodologies to create personalized learning experiences.
//             </p>
//           </div>

//           {/* Mission & Vision */}
//           <div className="grid md:grid-cols-2 gap-12 mb-20">
//             <div className="bg-blue-50 rounded-2xl p-8">
//               <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
//                 <span className="text-white text-2xl">🎯</span>
//               </div>
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
//               <p className="text-gray-700 leading-relaxed">
//                 To make quality education accessible to everyone, everywhere. We believe that 
//                 learning should be engaging, personalized, and available at your fingertips, 
//                 breaking down traditional barriers to education.
//               </p>
//             </div>
            
//             <div className="bg-purple-50 rounded-2xl p-8">
//               <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mb-6">
//                 <span className="text-white text-2xl">🔮</span>
//               </div>
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
//               <p className="text-gray-700 leading-relaxed">
//                 To create a world where anyone can learn anything, anytime. We envision a 
//                 future where personalized learning paths help individuals achieve their full 
//                 potential, regardless of their background or circumstances.
//               </p>
//             </div>
//           </div>

//           {/* Story Section */}
//           <div className="mb-20">
//             <div className="grid lg:grid-cols-2 gap-12 items-center">
//               <div>
//                 <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
//                 <p className="text-gray-700 mb-6 leading-relaxed">
//                   LearnVibe was born from a simple observation: traditional education systems 
//                   often fail to cater to individual learning styles and paces. Our founders, 
//                   passionate educators and technologists, came together to build a platform 
//                   that adapts to you - not the other way around.
//                 </p>
//                 <p className="text-gray-700 leading-relaxed">
//                   Since our inception, we've helped over 50,000 students discover the joy of 
//                   learning through our innovative platform. Our AI-powered system creates 
//                   personalized learning journeys that make education engaging and effective.
//                 </p>
//               </div>
//               <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
//                 <div className="text-center">
//                   <div className="text-6xl mb-4">🚀</div>
//                   <h3 className="text-2xl font-bold mb-4">Started in 2023</h3>
//                   <p className="opacity-90">
//                     From a small team with big dreams to serving thousands of learners worldwide
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Values Section */}
//           <div className="mb-20">
//             <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
//             <div className="grid md:grid-cols-3 gap-8">
//               <div className="text-center">
//                 <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <span className="text-green-600 text-2xl">💡</span>
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation</h3>
//                 <p className="text-gray-600">
//                   We constantly push boundaries to create better learning experiences through technology.
//                 </p>
//               </div>
              
//               <div className="text-center">
//                 <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <span className="text-blue-600 text-2xl">❤️</span>
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-3">Empathy</h3>
//                 <p className="text-gray-600">
//                   We understand that every learner is unique and deserves personalized attention.
//                 </p>
//               </div>
              
//               <div className="text-center">
//                 <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <span className="text-purple-600 text-2xl">🌍</span>
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-3">Accessibility</h3>
//                 <p className="text-gray-600">
//                   We believe quality education should be available to everyone, everywhere.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Contact Section */}
//       <div id="contact-section" className="bg-gray-50 py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           {/* Header */}
//           <div className="text-center mb-16">
//             <h1 className="text-5xl font-bold text-gray-900 mb-6">
//               Get in <span className="text-blue-600">Touch</span>
//             </h1>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
//             </p>
//           </div>

//           <div className="grid lg:grid-cols-2 gap-12">
//             {/* Contact Information */}
//             <div className="space-y-8">
//               <div>
//                 <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
//                 <p className="text-gray-600 mb-8">
//                   We're here to help you with any questions about our platform, courses, 
//                   or anything else you'd like to know.
//                 </p>
//               </div>

//               <div className="space-y-6">
//                 <div className="flex items-start">
//                   <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
//                     <span className="text-blue-600 text-xl">📧</span>
//                   </div>
//                   <div>
//                     <h3 className="font-bold text-gray-900 text-lg">Email Us</h3>
//                     <p className="text-gray-600">support@learnvibe.com</p>
//                     <p className="text-gray-500 text-sm">We'll reply within 24 hours</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start">
//                   <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
//                     <span className="text-green-600 text-xl">📞</span>
//                   </div>
//                   <div>
//                     <h3 className="font-bold text-gray-900 text-lg">Call Us</h3>
//                     <p className="text-gray-600">+1 (555) 123-LEARN</p>
//                     <p className="text-gray-500 text-sm">Mon-Fri from 9am to 6pm EST</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start">
//                   <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
//                     <span className="text-purple-600 text-xl">💬</span>
//                   </div>
//                   <div>
//                     <h3 className="font-bold text-gray-900 text-lg">Live Chat</h3>
//                     <p className="text-gray-600">Available 24/7</p>
//                     <p className="text-gray-500 text-sm">Get instant help from our team</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start">
//                   <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
//                     <span className="text-orange-600 text-xl">🏢</span>
//                   </div>
//                   <div>
//                     <h3 className="font-bold text-gray-900 text-lg">Visit Us</h3>
//                     <p className="text-gray-600">123 Learning Street</p>
//                     <p className="text-gray-600">Education City, EC 12345</p>
//                     <p className="text-gray-500 text-sm">Feel free to drop by our office</p>
//                   </div>
//                 </div>
//               </div>

//               {/* FAQ Preview */}
//               <div className="bg-blue-50 rounded-2xl p-6 mt-8">
//                 <h3 className="font-bold text-gray-900 text-lg mb-4">Quick Answers</h3>
//                 <div className="space-y-3">
//                   <div>
//                     <p className="font-medium text-gray-800">How do I reset my password?</p>
//                     <p className="text-gray-600 text-sm">Click "Forgot Password" on the login page.</p>
//                   </div>
//                   <div>
//                     <p className="font-medium text-gray-800">Are there free courses available?</p>
//                     <p className="text-gray-600 text-sm">Yes, we offer several free introductory courses.</p>
//                   </div>
//                   <div>
//                     <p className="font-medium text-gray-800">Can I download course materials?</p>
//                     <p className="text-gray-600 text-sm">Most courses offer downloadable resources.</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Contact Form - UPDATED WITH onSubmit HANDLER */}
//             <div className="bg-white rounded-2xl shadow-lg p-8">
//               <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>
//               <form className="space-y-6" onSubmit={handleContactSubmit}>
//                 <div className="grid md:grid-cols-2 gap-6">
//                   <div>
//                     <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
//                       Full Name *
//                     </label>
//                     <input
//                       type="text"
//                       id="name"
//                       name="name"
//                       required
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300"
//                       placeholder="Your full name"
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
//                       Email Address *
//                     </label>
//                     <input
//                       type="email"
//                       id="email"
//                       name="email"
//                       required
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300"
//                       placeholder="your.email@example.com"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
//                     Phone Number
//                   </label>
//                   <input
//                     type="tel"
//                     id="phone"
//                     name="phone"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300"
//                     placeholder="+1 (555) 123-4567"
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
//                     Subject *
//                   </label>
//                   <input
//                     type="text"
//                     id="subject"
//                     name="subject"
//                     required
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300"
//                     placeholder="What's this about?"
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
//                     Message *
//                   </label>
//                   <textarea
//                     id="message"
//                     name="message"
//                     rows="6"
//                     required
//                     minLength="10"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300 resize-vertical"
//                     placeholder="Tell us more about your inquiry..."
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//                 >
//                   Send Message
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;







import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, LogOut, LayoutDashboard, User, Target, Route, Briefcase, DollarSign } from 'lucide-react';
import { toast } from 'react-toastify';

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Navbar state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Function to check and update authentication status
  const checkAuthStatus = () => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData && userData !== 'undefined' && userData !== 'null') {
      try {
        const parsedUser = JSON.parse(userData);
        setIsAuthenticated(true);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing user data:', error);
        // Clear corrupted data
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setIsAuthenticated(false);
        setUser(null);
      }
    } else {
      setIsAuthenticated(false);
      setUser(null);
    }
  };

  // Check authentication status on component mount and route changes
  useEffect(() => {
    checkAuthStatus();
  }, [location.pathname]);

  // Navbar handlers
  const handleLogin = () => {
    navigate('/login');
  };

  const handleSignup = () => {
    navigate('/signup');
  };

  const handleDashboard = () => {
    navigate('/dashboard');
  };

  const handleProfile = () => {
    navigate('/profile');
  };

  const handlePath = () => {
    navigate('/path');
  };

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch('http://localhost:8000/api/auth/logout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        // Clear local storage
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        
        // Update state
        setIsAuthenticated(false);
        setUser(null);
        
        // Show success notification
        toast.success('Logged out successfully!');
        
        // Redirect to home
        navigate('/');
      } else {
        toast.error('Logout failed. Please try again.');
      }
    } catch (error) {
      console.error('Logout error:', error);
      // Even if API fails, clear local data
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setIsAuthenticated(false);
      setUser(null);
      toast.success('Logged out successfully!');
      navigate('/');
    }
  };


  // Hero handlers
  const handleGetStarted = () => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    if (token) {
      // User is logged in, redirect to dashboard or courses
      console.log('User already logged in, redirecting to dashboard');
      navigate('/path');
    } else {
      // User not logged in, redirect to signup
      navigate('/signup');
    }
  };

  const handleGetStarted2 = () =>{
    navigate('/path');
  };

  const handleWatchDemo = () => {
    // Connect to your demo functionality
    console.log('Watch Demo button clicked');
    // Example: open modal with demo video or navigate to demo page
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false); // Close mobile menu after clicking
    }
  };

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about-section');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false); // Close mobile menu after clicking
    }
  };

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false); // Close mobile menu after clicking
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false); // Close mobile menu after clicking
  };

  // Contact form handler - NEW FUNCTION ADDED
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const contactData = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone') || '',
      subject: formData.get('subject'),
      message: formData.get('message')
    };

    try {
      // Show loading state
      const submitButton = e.target.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;
      submitButton.textContent = 'Sending...';
      submitButton.disabled = true;

      const response = await fetch('http://localhost:8000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Show success toast
        toast.success(result.message || 'Message sent successfully!');
        
        // Reset form
        e.target.reset();
        
        // Redirect to home page after 2 seconds
        setTimeout(() => {
          navigate('/');
        }, 2000);
      } else {
        throw new Error(result.detail || result.message || 'Failed to send message');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error(error.message || 'Failed to send message. Please try again.');
    } finally {
      // Reset button state
      const submitButton = e.target.querySelector('button[type="submit"]');
      submitButton.textContent = 'Send Message';
      submitButton.disabled = false;
    }
  };

  return (
    <div>
      {/* Integrated Navbar */}
      <nav className="bg-gray-50 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={scrollToTop}>
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-xl">LV</span>
                </div>
                <span className="text-2xl font-bold text-gray-800">LearnVibe</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {/* Authentication Buttons */}
                {isAuthenticated ? (
                  <div className="flex items-center space-x-4">
                    <span className="text-gray-700">Welcome, {user?.name}</span>
                    <button
                      onClick={handleDashboard}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center space-x-2"
                    >
                      <LayoutDashboard size={16} />
                      <span>Dashboard</span>
                    </button>
                    <button
                      onClick={handleProfile}
                      className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center space-x-2"
                    >
                      <User size={16} />
                      <span>Profile</span>
                    </button>
                    <button
                      onClick={handlePath}
                      className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center space-x-2"
                    >
                      <User size={16} />
                      <span>Path</span>
                    </button>
                    
                    {/* Navigation Links for all users - MOVED AFTER PATH BUTTON */}
                    <button
                      onClick={scrollToServices}
                      className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      Services
                    </button>
                    <button
                      onClick={scrollToAbout}
                      className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      About Us
                    </button>
                    <button
                      onClick={scrollToContact}
                      className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      Contact
                    </button>

                    <button
                      onClick={handleLogout}
                      className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center space-x-2"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Navigation Links for all users - MOVED BEFORE AUTH BUTTONS */}
                    <button
                      onClick={scrollToServices}
                      className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      Services
                    </button>
                    <button
                      onClick={scrollToAbout}
                      className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      About Us
                    </button>
                    <button
                      onClick={scrollToContact}
                      className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      Contact
                    </button>

                    <button
                      onClick={handleLogin}
                      className="bg-transparent hover:bg-blue-50 text-blue-600 font-semibold py-2 px-4 border border-blue-600 rounded-lg transition duration-300"
                    >
                      Login
                    </button>
                    <button
                      onClick={handleSignup}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      Sign Up
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-700 hover:text-blue-600 focus:outline-none focus:text-blue-600"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50">
                {/* Authentication Buttons */}
                {isAuthenticated ? (
                  <div className="space-y-2 pt-2 border-t border-gray-200">
                    <div className="text-gray-700 px-4 py-2 font-medium">Welcome, {user?.name}</div>
                    <button
                      onClick={handleDashboard}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center space-x-2"
                    >
                      <LayoutDashboard size={16} />
                      <span>Dashboard</span>
                    </button>
                    <button
                      onClick={handleProfile}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center space-x-2"
                    >
                      <User size={16} />
                      <span>Profile</span>
                    </button>
                    <button
                      onClick={handlePath}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center space-x-2"
                    >
                      <User size={16} />
                      <span>Path</span>
                    </button>
                    
                    {/* Navigation Links for all users - MOVED AFTER PATH BUTTON */}
                    <button
                      onClick={scrollToServices}
                      className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      Services
                    </button>
                    <button
                      onClick={scrollToAbout}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      About Us
                    </button>
                    <button
                      onClick={scrollToContact}
                      className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      Contact
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center space-x-2"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2 pt-2 border-t border-gray-200">
                    {/* Navigation Links for all users - MOVED BEFORE AUTH BUTTONS */}
                    <button
                      onClick={scrollToServices}
                      className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      Services
                    </button>
                    <button
                      onClick={scrollToAbout}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      About Us
                    </button>
                    <button
                      onClick={scrollToContact}
                      className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      Contact
                    </button>

                    <button
                      onClick={handleLogin}
                      className="w-full bg-transparent hover:bg-blue-50 text-blue-600 font-semibold py-2 px-4 border border-blue-600 rounded-lg transition duration-300"
                    >
                      Login
                    </button>
                    <button
                      onClick={handleSignup}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
                    >
                      Sign Up
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            {/* Left side - Description */}
            <div className="lg:w-1/2 mb-10 lg:mb-0">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Welcome to{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  LearnVibe
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Discover the future of learning with our innovative platform. 
                LearnVibe brings together cutting-edge technology and personalized 
                education to help you achieve your goals faster than ever before.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">Interactive learning experiences</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">Personalized learning paths</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">Expert-curated content</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">24/7 learning support</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleGetStarted}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Start Learning Today
                </button>
                <button
                  onClick={handleWatchDemo}
                  className="bg-transparent hover:bg-white text-blue-600 font-semibold py-4 px-8 border-2 border-blue-600 rounded-xl text-lg transition duration-300 shadow-lg hover:shadow-xl"
                >
                  Watch Demo
                </button>
              </div>
              
              <div className="mt-8 flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">⭐</span>
                  <span>4.9/5 rating from 10k+ students</span>
                </div>
              </div>
            </div>

            {/* Right side - Logo */}
            <div className="lg:w-1/2 flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl transform rotate-3 hover:rotate-0 transition duration-500">
                  <span className="text-white font-bold text-8xl">LV</span>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  <span className="text-yellow-900 font-bold text-2xl">✨</span>
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                  <span className="text-green-900 font-bold text-xl">🚀</span>
                </div>
                <div className="absolute top-1/2 -left-8 w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-pink-900 font-bold text-lg">💡</span>
                </div>
                
                {/* Floating stats */}
                <div className="absolute -top-8 left-1/4 bg-white rounded-lg shadow-lg p-3 transform -rotate-12">
                  <div className="text-sm font-semibold text-gray-800">50k+</div>
                  <div className="text-xs text-gray-600">Students</div>
                </div>
                <div className="absolute -bottom-8 right-1/4 bg-white rounded-lg shadow-lg p-3 transform rotate-12">
                  <div className="text-sm font-semibold text-gray-800">1000+</div>
                  <div className="text-xs text-gray-600">Courses</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Stats Section */}
        <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600">50k+</div>
                <div className="text-gray-600 mt-2">Active Students</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">1000+</div>
                <div className="text-gray-600 mt-2">Expert Courses</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-indigo-600">95%</div>
                <div className="text-gray-600 mt-2">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600">24/7</div>
                <div className="text-gray-600 mt-2">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div id="services-section" className="bg-gradient-to-br from-gray-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-blue-600">Core Services</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From skill assessment to career launch - a complete AI-powered journey to transform your learning into earning.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Service 1: AI Assessment */}
            <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 border border-blue-100 hover:border-blue-200">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <Target className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Smart Skill Assessment</h3>
                  <p className="text-blue-600 text-sm font-semibold">Know exactly where to start</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                AI-powered diagnostics identify your exact skill gaps through adaptive testing and personalized competency mapping.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3"></div>
                  <span>10-question adaptive assessment</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3"></div>
                  <span>Personalized skill gap analysis</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3"></div>
                  <span>Custom learning roadmap</span>
                </div>
              </div>
            </div>

            {/* Service 2: Learning Path */}
            <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 border border-purple-100 hover:border-purple-200">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <Route className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Adaptive Learning Path</h3>
                  <p className="text-purple-600 text-sm font-semibold">Learn at your perfect pace</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Dynamic roadmap that adjusts in real-time based on your progress, keeping you challenged and engaged.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-3"></div>
                  <span>AI-curated daily tasks</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-3"></div>
                  <span>Real-time progress tracking</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-3"></div>
                  <span>Performance-based adjustments</span>
                </div>
              </div>
            </div>

            {/* Service 3: Project Validation */}
            <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 border border-green-100 hover:border-green-200">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <Briefcase className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Project Portfolio Builder</h3>
                  <p className="text-green-600 text-sm font-semibold">Showcase real skills</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Build professional portfolios with real-world projects that demonstrate your capabilities to employers.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-3"></div>
                  <span>Industry-relevant projects</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-3"></div>
                  <span>Automated portfolio generation</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-3"></div>
                  <span>Professional presentation</span>
                </div>
              </div>
            </div>

            {/* Service 4: Career Launch */}
            <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 border border-orange-100 hover:border-orange-200">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <DollarSign className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Career Launch Platform</h3>
                  <p className="text-orange-600 text-sm font-semibold">Turn skills into income</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Direct pathways to monetize your skills through freelancing, internships, and job opportunities.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mr-3"></div>
                  <span>Freelance opportunity matching</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mr-3"></div>
                  <span>Job & internship curation</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mr-3"></div>
                  <span>Career guidance & certification</span>
                </div>
              </div>
            </div>
          </div>

          {/* Process Flow Visualization */}
          {/* <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Your Journey to Career Success</h3>
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="text-center mb-6 md:mb-0">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold">1</span>
                </div>
                <p className="text-sm font-semibold text-gray-700">Assess Skills</p>
              </div>
              <div className="hidden md:block text-gray-300 mx-4">➜</div>
              <div className="text-center mb-6 md:mb-0">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold">2</span>
                </div>
                <p className="text-sm font-semibold text-gray-700">Learn Smart</p>
              </div>
              <div className="hidden md:block text-gray-300 mx-4">➜</div>
              <div className="text-center mb-6 md:mb-0">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold">3</span>
                </div>
                <p className="text-sm font-semibold text-gray-700">Build Portfolio</p>
              </div>
              <div className="hidden md:block text-gray-300 mx-4">➜</div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold">4</span>
                </div>
                <p className="text-sm font-semibold text-gray-700">Launch Career</p>
              </div>
            </div>
          </div> */}

          {/* CTA Section */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Career?</h3>
              <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">
                Join thousands of learners who have accelerated their career growth with our 
                comprehensive AI-powered learning ecosystem.
              </p>
              <button
                onClick={handleGetStarted2}
                className="bg-white text-blue-600 hover:bg-blue-50 font-bold py-4 px-8 rounded-xl text-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Start Your Journey Today
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* About Us Section */}
      <div id="about-section" className="bg-white py-20">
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
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact-section" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Get in <span className="text-blue-600">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
                <p className="text-gray-600 mb-8">
                  We're here to help you with any questions about our platform, courses, 
                  or anything else you'd like to know.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-blue-600 text-xl">📧</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Email Us</h3>
                    <p className="text-gray-600">support@learnvibe.com</p>
                    <p className="text-gray-500 text-sm">We'll reply within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-green-600 text-xl">📞</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Call Us</h3>
                    <p className="text-gray-600">+1 (555) 123-LEARN</p>
                    <p className="text-gray-500 text-sm">Mon-Fri from 9am to 6pm EST</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-purple-600 text-xl">💬</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Live Chat</h3>
                    <p className="text-gray-600">Available 24/7</p>
                    <p className="text-gray-500 text-sm">Get instant help from our team</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-orange-600 text-xl">🏢</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Visit Us</h3>
                    <p className="text-gray-600">123 Learning Street</p>
                    <p className="text-gray-600">Education City, EC 12345</p>
                    <p className="text-gray-500 text-sm">Feel free to drop by our office</p>
                  </div>
                </div>
              </div>

              {/* FAQ Preview */}
              <div className="bg-blue-50 rounded-2xl p-6 mt-8">
                <h3 className="font-bold text-gray-900 text-lg mb-4">Quick Answers</h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-gray-800">How do I reset my password?</p>
                    <p className="text-gray-600 text-sm">Click "Forgot Password" on the login page.</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Are there free courses available?</p>
                    <p className="text-gray-600 text-sm">Yes, we offer several free introductory courses.</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Can I download course materials?</p>
                    <p className="text-gray-600 text-sm">Most courses offer downloadable resources.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form - UPDATED WITH onSubmit HANDLER */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              <form className="space-y-6" onSubmit={handleContactSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    required
                    minLength="10"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300 resize-vertical"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;