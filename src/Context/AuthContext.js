// // AuthContext.js - Create this context file
// import React, { createContext, useState, useContext, useEffect } from 'react';

// const AuthContext = createContext(null);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(null);
//   const [email, setEmail] = useState(null);

//   // Initialize from localStorage on mount (for browser environment)
//   useEffect(() => {
//     if (typeof window !== 'undefined' && window.localStorage) {
//       const storedToken = localStorage.getItem('token');
//       const storedUser = localStorage.getItem('user');
//       const storedEmail = localStorage.getItem('userEmail');
      
//       if (storedToken) setToken(storedToken);
//       if (storedUser) setUser(JSON.parse(storedUser));
//       if (storedEmail) setEmail(storedEmail);
//     }
//   }, []);

//   const login = (userData, authToken, userEmail) => {
//     setUser(userData);
//     setToken(authToken);
//     setEmail(userEmail);
    
//     // Store in localStorage if available
//     if (typeof window !== 'undefined' && window.localStorage) {
//       localStorage.setItem('token', authToken);
//       localStorage.setItem('user', JSON.stringify(userData));
//       localStorage.setItem('userEmail', userEmail);
//     }
//   };

//   const logout = () => {
//     setUser(null);
//     setToken(null);
//     setEmail(null);
    
//     // Clear localStorage if available
//     if (typeof window !== 'undefined' && window.localStorage) {
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//       localStorage.removeItem('userEmail');
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, email, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// // Login.js - Updated component
// import React, { useState } from 'react';
// import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import { useAuth } from './AuthContext';

// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
    
//     try {
//       const response = await fetch('http://localhost:8000/api/auth/login', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(formData),
//       });
      
//       const data = await response.json();
      
//       if (response.ok) {
//         // Store token, user data, and email in session using context
//         const userData = data.user || data.data || {};
//         login(userData, data.token, formData.email);
        
//         // Show success notification
//         toast.success('Login successful! Welcome back!');
        
//         // Redirect to home page
//         navigate('/');
//       } else {
//         // Handle login error
//         toast.error(data.message || 'Login failed. Please try again.');
//       }
//     } catch (error) {
//       console.error('Login error:', error);
//       toast.error('Network error. Please check your connection and try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md w-full space-y-8">
//         <div>
//           {/* Logo */}
//           <div className="flex justify-center">
//             <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
//               <span className="text-white font-bold text-2xl">LV</span>
//             </div>
//           </div>
//           <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
//             Welcome back to LearnVibe
//           </h2>
//           <p className="mt-2 text-center text-sm text-gray-600">
//             Sign in to your account to continue learning
//           </p>
//         </div>

//         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//           <div className="space-y-4">
//             <div>
//               <label htmlFor="email" className="block text-sm font-medium text-gray-700">
//                 Email address
//               </label>
//               <div className="mt-1 relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Mail className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   required
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="Enter your email"
//                 />
//               </div>
//             </div>

//             <div>
//               <label htmlFor="password" className="block text-sm font-medium text-gray-700">
//                 Password
//               </label>
//               <div className="mt-1 relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Lock className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="password"
//                   name="password"
//                   type={showPassword ? 'text' : 'password'}
//                   required
//                   value={formData.password}
//                   onChange={handleInputChange}
//                   className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="Enter your password"
//                 />
//                 <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="text-gray-400 hover:text-gray-500 focus:outline-none focus:text-gray-500"
//                   >
//                     {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="flex items-center justify-between">
//             <div className="flex items-center">
//               <input
//                 id="remember-me"
//                 name="remember-me"
//                 type="checkbox"
//                 className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//               />
//               <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
//                 Remember me
//               </label>
//             </div>

//             <div className="text-sm">
//               <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
//                 Forgot your password?
//               </a>
//             </div>
//           </div>

//           <div>
//             <button
//               type="submit"
//               disabled={isLoading}
//               className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {isLoading ? 'Signing in...' : 'Sign in'}
//             </button>
//           </div>

//           <div className="text-center">
//             <span className="text-sm text-gray-600">
//               Don't have an account?{' '}
//               <button 
//                 onClick={() => navigate('/signup')} 
//                 className="font-medium text-blue-600 hover:text-blue-500"
//               >
//                 Sign up here
//               </button>
//             </span>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;

// // Example usage in App.js
// // Wrap your app with AuthProvider:
// // import { AuthProvider } from './AuthContext';
// // 
// // function App() {
// //   return (
// //     <AuthProvider>
// //       <Router>
// //         {/* Your routes */}
// //       </Router>
// //     </AuthProvider>
// //   );
// // }

// // Example Logout Component
// import { useAuth } from './AuthContext';
// import { useNavigate } from 'react-router-dom';

// const LogoutButton = () => {
//   const { logout, email } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   return (
//     <div>
//       {email && <p>Logged in as: {email}</p>}
//       <button onClick={handleLogout}>Logout</button>
//     </div>
//   );
// };




// AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [userEmail, setUserEmail] = useState(null);

  // Initialize from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    const storedEmail = localStorage.getItem('userEmail');
    
    if (storedToken) setToken(storedToken);
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedEmail) setUserEmail(storedEmail);
  }, []);

  const login = (userData, authToken, email) => {
    setUser(userData);
    setToken(authToken);
    setUserEmail(email);
    
    // Store in localStorage
    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('userEmail', email);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setUserEmail(null);
    
    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('userEmail');
  };

  const value = {
    user,
    token,
    userEmail,
    login,
    logout,
    isAuthenticated: !!token
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};