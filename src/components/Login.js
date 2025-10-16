
// // Login.js
// import React, { useState } from 'react';
// import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';

// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [showForgotPassword, setShowForgotPassword] = useState(false);
//   const [forgotPasswordData, setForgotPasswordData] = useState({
//     email: '',
//     code: '',
//     newPassword: '',
//     confirmPassword: ''
//   });
//   const [resetStep, setResetStep] = useState('request'); // 'request', 'verify', 'reset'
//   const navigate = useNavigate();

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleForgotPasswordChange = (e) => {
//     setForgotPasswordData({
//       ...forgotPasswordData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const validateEmail = (email) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   };

//   const validatePassword = (password) => {
//     return password.length >= 6;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     // Validation
//     if (!formData.email || !formData.password) {
//       toast.error('Please fill in all fields');
//       return;
//     }

//     if (!validateEmail(formData.email)) {
//       toast.error('Please enter a valid email address');
//       return;
//     }

//     if (!validatePassword(formData.password)) {
//       toast.error('Password must be at least 6 characters long');
//       return;
//     }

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
//         // Store token and user data
//         localStorage.setItem('token', data.token);
//         localStorage.setItem('user', JSON.stringify(data.user || data.data || {}));
        
//         toast.success('Login successful! Welcome back!');
//         navigate('/');
//       } else {
//         toast.error(data.detail || data.message || 'Login failed. Please try again.');
//       }
//     } catch (error) {
//       console.error('Login error:', error);
//       toast.error('Network error. Please check your connection and try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleGoogleSignIn = async () => {
//     setIsLoading(true);
    
//     try {
//       // For demo purposes - using mock Google data
//       // In production, implement proper Google OAuth
//       const mockGoogleUser = {
//         google_id: `google_${Math.random().toString(36).substr(2, 9)}`,
//         email: 'demo@example.com',
//         name: 'Google User Demo',
//         profile_picture: null
//       };
      
//       const response = await fetch('http://localhost:8000/api/auth/google', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(mockGoogleUser),
//       });
      
//       const data = await response.json();
      
//       if (response.ok) {
//         localStorage.setItem('token', data.token);
//         localStorage.setItem('user', JSON.stringify(data.user));
//         toast.success('Demo Google sign-in successful!');
//         navigate('/');
//       } else {
//         toast.error(data.detail || 'Google sign-in failed');
//       }
//     } catch (error) {
//       console.error('Google sign-in error:', error);
//       toast.error('Google sign-in failed. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleForgotPasswordRequest = async (e) => {
//     e.preventDefault();
    
//     if (!forgotPasswordData.email || !validateEmail(forgotPasswordData.email)) {
//       toast.error('Please enter a valid email address');
//       return;
//     }

//     setIsLoading(true);
    
//     try {
//       const response = await fetch('http://localhost:8000/api/auth/forgot-password', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ email: forgotPasswordData.email }),
//       });
      
//       const data = await response.json();
      
//       if (response.ok) {
//         toast.success('Reset code sent to your email!');
//         // In development mode, show the code in console
//         if (data.code) {
//           console.log('Development mode - Reset code:', data.code);
//           toast.info(`Development: Reset code is ${data.code}`);
//         }
//         setResetStep('verify');
//       } else {
//         toast.error(data.detail || 'Failed to send reset code');
//       }
//     } catch (error) {
//       console.error('Forgot password error:', error);
//       toast.error('Failed to process request. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleVerifyResetCode = async (e) => {
//     e.preventDefault();
    
//     if (!forgotPasswordData.code || forgotPasswordData.code.length !== 6) {
//       toast.error('Please enter the 6-digit verification code');
//       return;
//     }

//     setIsLoading(true);
    
//     try {
//       const response = await fetch('http://localhost:8000/api/auth/verify-reset-code', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           email: forgotPasswordData.email,
//           code: forgotPasswordData.code
//         }),
//       });
      
//       const data = await response.json();
      
//       if (response.ok) {
//         toast.success('Code verified! Please set your new password.');
//         setResetStep('reset');
//       } else {
//         toast.error(data.detail || 'Invalid verification code');
//       }
//     } catch (error) {
//       console.error('Verify code error:', error);
//       toast.error('Failed to verify code. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleResetPassword = async (e) => {
//     e.preventDefault();
    
//     if (!forgotPasswordData.newPassword || !forgotPasswordData.confirmPassword) {
//       toast.error('Please fill in all password fields');
//       return;
//     }

//     if (forgotPasswordData.newPassword !== forgotPasswordData.confirmPassword) {
//       toast.error('Passwords do not match');
//       return;
//     }

//     if (!validatePassword(forgotPasswordData.newPassword)) {
//       toast.error('Password must be at least 6 characters long');
//       return;
//     }
    
//     setIsLoading(true);
    
//     try {
//       const response = await fetch('http://localhost:8000/api/auth/reset-password', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           email: forgotPasswordData.email,
//           code: forgotPasswordData.code,
//           new_password: forgotPasswordData.newPassword
//         }),
//       });
      
//       const data = await response.json();
      
//       if (response.ok) {
//         toast.success('Password reset successfully! Please login with your new password.');
//         setShowForgotPassword(false);
//         setResetStep('request');
//         setForgotPasswordData({
//           email: '',
//           code: '',
//           newPassword: '',
//           confirmPassword: ''
//         });
//       } else {
//         toast.error(data.detail || 'Failed to reset password');
//       }
//     } catch (error) {
//       console.error('Reset password error:', error);
//       toast.error('Failed to reset password. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const renderForgotPasswordForm = () => {
//     if (!showForgotPassword) return null;

//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//         <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 shadow-xl">
//           <div className="flex justify-between items-center mb-4">
//             <h3 className="text-lg font-semibold text-gray-900">
//               {resetStep === 'request' && 'Reset Password'}
//               {resetStep === 'verify' && 'Verify Code'}
//               {resetStep === 'reset' && 'Set New Password'}
//             </h3>
//             <button
//               onClick={() => {
//                 setShowForgotPassword(false);
//                 setResetStep('request');
//                 setForgotPasswordData({
//                   email: '',
//                   code: '',
//                   newPassword: '',
//                   confirmPassword: ''
//                 });
//               }}
//               className="text-gray-500 hover:text-gray-700 transition-colors"
//               disabled={isLoading}
//             >
//               ✕
//             </button>
//           </div>

//           {resetStep === 'request' && (
//             <form onSubmit={handleForgotPasswordRequest} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={forgotPasswordData.email}
//                   onChange={handleForgotPasswordChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                   placeholder="Enter your email"
//                   disabled={isLoading}
//                 />
//               </div>
//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
//               >
//                 {isLoading ? (
//                   <span className="flex items-center justify-center">
//                     <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                     Sending...
//                   </span>
//                 ) : (
//                   'Send Reset Code'
//                 )}
//               </button>
//             </form>
//           )}

//           {resetStep === 'verify' && (
//             <form onSubmit={handleVerifyResetCode} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Verification Code
//                 </label>
//                 <input
//                   type="text"
//                   name="code"
//                   value={forgotPasswordData.code}
//                   onChange={handleForgotPasswordChange}
//                   required
//                   maxLength={6}
//                   pattern="[0-9]{6}"
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg font-mono tracking-widest transition-colors"
//                   placeholder="000000"
//                   disabled={isLoading}
//                 />
//                 <p className="text-xs text-gray-500 mt-2 text-center">
//                   Check your email for the 6-digit verification code
//                 </p>
//               </div>
//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
//               >
//                 {isLoading ? (
//                   <span className="flex items-center justify-center">
//                     <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                     Verifying...
//                   </span>
//                 ) : (
//                   'Verify Code'
//                 )}
//               </button>
//             </form>
//           )}

//           {resetStep === 'reset' && (
//             <form onSubmit={handleResetPassword} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   New Password
//                 </label>
//                 <input
//                   type="password"
//                   name="newPassword"
//                   value={forgotPasswordData.newPassword}
//                   onChange={handleForgotPasswordChange}
//                   required
//                   minLength={6}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                   placeholder="Enter new password"
//                   disabled={isLoading}
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Confirm Password
//                 </label>
//                 <input
//                   type="password"
//                   name="confirmPassword"
//                   value={forgotPasswordData.confirmPassword}
//                   onChange={handleForgotPasswordChange}
//                   required
//                   minLength={6}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                   placeholder="Confirm new password"
//                   disabled={isLoading}
//                 />
//               </div>
//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
//               >
//                 {isLoading ? (
//                   <span className="flex items-center justify-center">
//                     <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                     Resetting...
//                   </span>
//                 ) : (
//                   'Reset Password'
//                 )}
//               </button>
//             </form>
//           )}
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md w-full space-y-8">
//         <div>
//           {/* Logo */}
//           <div className="flex justify-center">
//             <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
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

//         {/* Google Sign-In Button */}
//         <div>
//           <button
//             onClick={handleGoogleSignIn}
//             disabled={isLoading}
//             className="w-full flex justify-center items-center gap-3 py-3 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//           >
//             <img 
//               src="https://www.google.com/favicon.ico" 
//               alt="Google" 
//               className="w-5 h-5"
//             />
//             {isLoading ? 'Signing in...' : 'Sign in with Google'}
//           </button>
//         </div>

//         <div className="relative">
//           <div className="absolute inset-0 flex items-center">
//             <div className="w-full border-t border-gray-300" />
//           </div>
//           <div className="relative flex justify-center text-sm">
//             <span className="px-2 bg-transparent text-gray-500">Or continue with email</span>
//           </div>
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
//                   className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                   placeholder="Enter your email"
//                   disabled={isLoading}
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
//                   className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                   placeholder="Enter your password"
//                   disabled={isLoading}
//                 />
//                 <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="text-gray-400 hover:text-gray-500 focus:outline-none focus:text-gray-500 transition-colors"
//                     disabled={isLoading}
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
//                 disabled={isLoading}
//               />
//               <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
//                 Remember me
//               </label>
//             </div>

//             <div className="text-sm">
//               <button
//                 type="button"
//                 onClick={() => setShowForgotPassword(true)}
//                 className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
//                 disabled={isLoading}
//               >
//                 Forgot your password?
//               </button>
//             </div>
//           </div>

//           <div>
//             <button
//               type="submit"
//               disabled={isLoading}
//               className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
//             >
//               {isLoading ? (
//                 <span className="flex items-center">
//                   <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                   Signing in...
//                 </span>
//               ) : (
//                 'Sign in'
//               )}
//             </button>
//           </div>

//           <div className="text-center">
//             <span className="text-sm text-gray-600">
//               Don't have an account?{' '}
//               <button 
//                 type="button"
//                 onClick={() => navigate('/signup')} 
//                 className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
//                 disabled={isLoading}
//               >
//                 Sign up here
//               </button>
//             </span>
//           </div>
//         </form>

//         {renderForgotPasswordForm()}
//       </div>
//     </div>
//   );
// };

// export default Login;














import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordData, setForgotPasswordData] = useState({
    email: '',
    code: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [resetStep, setResetStep] = useState('request'); // 'request', 'verify', 'reset'
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleForgotPasswordChange = (e) => {
    setForgotPasswordData({
      ...forgotPasswordData,
      [e.target.name]: e.target.value
    });
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!validateEmail(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (!validatePassword(formData.password)) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        // Store token and user data
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user || data.data || {}));
        
        toast.success('Login successful! Welcome back!');
        navigate('/');
      } else {
        toast.error(data.detail || data.message || 'Login failed. Please try again.');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPasswordRequest = async (e) => {
    e.preventDefault();
    
    if (!forgotPasswordData.email || !validateEmail(forgotPasswordData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:8000/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: forgotPasswordData.email }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        toast.success('Reset code sent to your email! Please check your inbox.');
        setResetStep('verify');
      } else {
        toast.error(data.detail || 'Failed to send reset code');
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      toast.error('Failed to process request. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyResetCode = async (e) => {
    e.preventDefault();
    
    if (!forgotPasswordData.code || forgotPasswordData.code.length !== 6) {
      toast.error('Please enter the 6-digit verification code');
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:8000/api/auth/verify-reset-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: forgotPasswordData.email,
          code: forgotPasswordData.code
        }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        toast.success('Code verified! Please set your new password.');
        setResetStep('reset');
      } else {
        toast.error(data.detail || 'Invalid verification code');
      }
    } catch (error) {
      console.error('Verify code error:', error);
      toast.error('Failed to verify code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    
    if (!forgotPasswordData.newPassword || !forgotPasswordData.confirmPassword) {
      toast.error('Please fill in all password fields');
      return;
    }

    if (forgotPasswordData.newPassword !== forgotPasswordData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (!validatePassword(forgotPasswordData.newPassword)) {
      toast.error('Password must be at least 6 characters long');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:8000/api/auth/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: forgotPasswordData.email,
          code: forgotPasswordData.code,
          new_password: forgotPasswordData.newPassword
        }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        toast.success('Password reset successfully! Please login with your new password.');
        setShowForgotPassword(false);
        setResetStep('request');
        setForgotPasswordData({
          email: '',
          code: '',
          newPassword: '',
          confirmPassword: ''
        });
      } else {
        toast.error(data.detail || 'Failed to reset password');
      }
    } catch (error) {
      console.error('Reset password error:', error);
      toast.error('Failed to reset password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderForgotPasswordForm = () => {
    if (!showForgotPassword) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 shadow-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {resetStep === 'request' && 'Reset Password'}
              {resetStep === 'verify' && 'Verify Code'}
              {resetStep === 'reset' && 'Set New Password'}
            </h3>
            <button
              onClick={() => {
                setShowForgotPassword(false);
                setResetStep('request');
                setForgotPasswordData({
                  email: '',
                  code: '',
                  newPassword: '',
                  confirmPassword: ''
                });
              }}
              className="text-gray-500 hover:text-gray-700 transition-colors"
              disabled={isLoading}
            >
              ✕
            </button>
          </div>

          {resetStep === 'request' && (
            <form onSubmit={handleForgotPasswordRequest} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={forgotPasswordData.email}
                  onChange={handleForgotPasswordChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  placeholder="Enter your email"
                  disabled={isLoading}
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Sending...
                  </span>
                ) : (
                  'Send Reset Code'
                )}
              </button>
            </form>
          )}

          {resetStep === 'verify' && (
            <form onSubmit={handleVerifyResetCode} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Verification Code
                </label>
                <input
                  type="text"
                  name="code"
                  value={forgotPasswordData.code}
                  onChange={handleForgotPasswordChange}
                  required
                  maxLength={6}
                  pattern="[0-9]{6}"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg font-mono tracking-widest transition-colors"
                  placeholder="000000"
                  disabled={isLoading}
                />
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Check your email for the 6-digit verification code
                </p>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Verifying...
                  </span>
                ) : (
                  'Verify Code'
                )}
              </button>
            </form>
          )}

          {resetStep === 'reset' && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  name="newPassword"
                  value={forgotPasswordData.newPassword}
                  onChange={handleForgotPasswordChange}
                  required
                  minLength={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  placeholder="Enter new password"
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={forgotPasswordData.confirmPassword}
                  onChange={handleForgotPasswordChange}
                  required
                  minLength={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  placeholder="Confirm new password"
                  disabled={isLoading}
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Resetting...
                  </span>
                ) : (
                  'Reset Password'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          {/* Logo */}
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-2xl">LV</span>
            </div>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Welcome back to LearnVibe
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to your account to continue learning
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  placeholder="Enter your email"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  placeholder="Enter your password"
                  disabled={isLoading}
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-gray-500 focus:outline-none focus:text-gray-500 transition-colors"
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                disabled={isLoading}
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                disabled={isLoading}
              >
                Forgot your password?
              </button>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
            >
              {isLoading ? (
                <span className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Signing in...
                </span>
              ) : (
                'Sign in'
              )}
            </button>
          </div>

          <div className="text-center">
            <span className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button 
                type="button"
                onClick={() => navigate('/signup')} 
                className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                disabled={isLoading}
              >
                Sign up here
              </button>
            </span>
          </div>
        </form>

        {renderForgotPasswordForm()}
      </div>
    </div>
  );
};

export default Login;




