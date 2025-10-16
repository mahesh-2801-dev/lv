
//------New Code---------
// import React, { useState, useEffect } from 'react';
// import { User, Mail, Calendar, Camera, BookOpen, GraduationCap, Hash, Phone, MapPin, Award, Save, Sparkles, UserPlus } from 'lucide-react';
// import { useNavigate } from "react-router-dom";

// export default function Profile() {
//   const [student, setStudent] = useState({
//     name: '',
//     email: '',
//     dob: '',
//     phone: '',
//     studentId: '',
//     major: '',
//     year: 'Freshman (1st Year)',
//     gpa: '',
//     address: '',
//     enrollmentDate: '',
//     expectedGraduation: '',
//     profilePic: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop'
//   });

//   const [profiles, setProfiles] = useState([]);
//   const [selectedProfileIndex, setSelectedProfileIndex] = useState(null);
//   const [showForm, setShowForm] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // API Base URL - Change this to your actual API endpoint
//   const API_BASE_URL = 'http://localhost:8000/api';
//   const navigate = useNavigate();

//   // Fetch all profiles on component mount
//   useEffect(() => {
//     fetchProfiles();
//   }, []);

//   // Fetch profiles from database
//   const fetchProfiles = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(`${API_BASE_URL}/students`);
      
//       if (!response.ok) {
//         throw new Error('Failed to fetch profiles');
//       }
      
//       const data = await response.json();
//       setProfiles(data);
      
//       if (data.length > 0) {
//         setShowForm(false);
//         setSelectedProfileIndex(0);
//       }
//     } catch (err) {
//       console.error('Error fetching profiles:', err);
//       //setError('Failed to load profiles. Using local mode.');
//       // Continue with empty profiles array if API fails
//       setProfiles([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (field, value) => {
//     setStudent({ ...student, [field]: value });
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setStudent({ ...student, profilePic: reader.result });
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
    
//     if (!student.name || !student.email || !student.studentId) {
//       alert('Please fill in all required fields (Name, Email, Student ID)');
//       return;
//     }

//     setLoading(true);
//     setError(null);

//     try {
//       if (selectedProfileIndex !== null && profiles[selectedProfileIndex]) {
//         // Update existing profile
//         const profileId = profiles[selectedProfileIndex].id;
        
//         const response = await fetch(`${API_BASE_URL}/students/${profileId}`, {
//           method: 'PUT',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify(student)
//         });

//         if (!response.ok) {
//           throw new Error('Failed to update profile');
//         }

//         const updatedProfile = await response.json();
//         const updatedProfiles = [...profiles];
//         updatedProfiles[selectedProfileIndex] = updatedProfile;
//         setProfiles(updatedProfiles);
//         alert('Profile updated successfully!');
//       } else {
//         // Create new profile
//         const response = await fetch(`${API_BASE_URL}/students`, {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify(student)
//         });

//         if (!response.ok) {
//           throw new Error('Failed to create profile');
//         }

//         const newProfile = await response.json();
//         setProfiles([...profiles, newProfile]);
//         setSelectedProfileIndex(profiles.length);
//         alert('Profile created successfully!');
//         navigate("/");
//       }

//       setShowForm(false);
//     } catch (err) {
//       console.error('Error saving profile:', err);
//       setError('Failed to save profile. Please try again.');
//       alert('Failed to save profile. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreateNew = () => {
//     setStudent({
//       name: '',
//       email: '',
//       dob: '',
//       phone: '',
//       studentId: '',
//       major: '',
//       year: 'Freshman (1st Year)',
//       gpa: '',
//       address: '',
//       enrollmentDate: '',
//       expectedGraduation: '',
//       profilePic: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop'
//     });
//     setSelectedProfileIndex(null);
//     setShowForm(true);
//     setError(null);
//   };

//   const handleEditProfile = (index) => {
//     setStudent(profiles[index]);
//     setSelectedProfileIndex(index);
//     setShowForm(true);
//     setError(null);
//   };

//   const handleViewProfile = (index) => {
//     setSelectedProfileIndex(index);
//     setShowForm(false);
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return 'Not set';
//     const options = { year: 'numeric', month: 'long', day: 'numeric' };
//     return new Date(dateString).toLocaleDateString('en-US', options);
//   };

//   // Loading state
//   if (loading && profiles.length === 0) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 flex items-center justify-center">
//         <div className="text-center">
//           <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
//           <p className="mt-4 text-gray-600 font-semibold">Loading profiles...</p>
//         </div>
//       </div>
//     );
//   }

//   if (showForm) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 p-4 py-8 relative overflow-hidden">
//         {/* Animated Background Elements */}
//         <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
//           <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
//           <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-700"></div>
//           <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div>
//         </div>

//         <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl max-w-4xl mx-auto p-8 relative border border-white/20">
//           {/* Error Message */}
//           {error && (
//             <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
//               {error}
//             </div>
//           )}

//           {/* Header with Icon */}
//           <div className="text-center mb-8">
//             <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-4 shadow-lg transform hover:scale-110 transition-transform">
//               <Sparkles className="w-8 h-8 text-white" />
//             </div>
//             <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
//               {selectedProfileIndex !== null ? 'Edit Student Profile' : 'Create Student Profile'}
//             </h1>
//             <p className="text-gray-600">Fill in your details to get started</p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-8">
//             {/* Profile Picture Upload with Glow Effect */}
//             <div className="flex flex-col items-center mb-6">
//               <div className="relative group">
//                 <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur opacity-30 group-hover:opacity-50 transition"></div>
//                 <img
//                   src={student.profilePic}
//                   alt="Profile"
//                   className="relative w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover"
//                 />
//                 <label className="absolute bottom-0 right-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full p-3 cursor-pointer hover:from-indigo-700 hover:to-purple-700 transition shadow-xl transform hover:scale-110">
//                   <Camera className="w-5 h-5 text-white" />
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={handleImageUpload}
//                     className="hidden"
//                   />
//                 </label>
//               </div>
//               <p className="text-sm text-gray-500 mt-3 font-medium">Click camera to upload photo</p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               {/* Personal Information */}
//               <div className="space-y-5">
//                 <div className="flex items-center space-x-2 mb-4">
//                   <div className="h-1 w-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded"></div>
//                   <h3 className="text-xl font-bold text-gray-800">Personal Information</h3>
//                 </div>
                
//                 <div className="group">
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">
//                     Full Name <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     value={student.name}
//                     onChange={(e) => handleInputChange('name', e.target.value)}
//                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-gray-50 hover:bg-white"
//                     placeholder="Enter full name"
//                     required
//                   />
//                 </div>

//                 <div className="group">
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">
//                     Email Address <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="email"
//                     value={student.email}
//                     onChange={(e) => handleInputChange('email', e.target.value)}
//                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-gray-50 hover:bg-white"
//                     placeholder="example@university.edu"
//                     required
//                   />
//                 </div>

//                 <div className="group">
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
//                   <input
//                     type="tel"
//                     value={student.phone}
//                     onChange={(e) => handleInputChange('phone', e.target.value)}
//                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-gray-50 hover:bg-white"
//                     placeholder="+1 (555) 123-4567"
//                   />
//                 </div>

//                 <div className="group">
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth</label>
//                   <input
//                     type="date"
//                     value={student.dob}
//                     onChange={(e) => handleInputChange('dob', e.target.value)}
//                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-gray-50 hover:bg-white"
//                   />
//                 </div>

//                 <div className="group">
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
//                   <textarea
//                     value={student.address}
//                     onChange={(e) => handleInputChange('address', e.target.value)}
//                     rows="3"
//                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-gray-50 hover:bg-white resize-none"
//                     placeholder="Enter full address"
//                   />
//                 </div>
//               </div>

//               {/* Academic Information */}
//               <div className="space-y-5">
//                 <div className="flex items-center space-x-2 mb-4">
//                   <div className="h-1 w-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded"></div>
//                   <h3 className="text-xl font-bold text-gray-800">Academic Information</h3>
//                 </div>
                
//                 <div className="group">
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">
//                     Student ID <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     value={student.studentId}
//                     onChange={(e) => handleInputChange('studentId', e.target.value)}
//                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-gray-50 hover:bg-white"
//                     placeholder="STU2024001"
//                     required
//                   />
//                 </div>

//                 <div className="group">
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Major / Program</label>
//                   <input
//                     type="text"
//                     value={student.major}
//                     onChange={(e) => handleInputChange('major', e.target.value)}
//                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-gray-50 hover:bg-white"
//                     placeholder="Computer Science"
//                   />
//                 </div>

//                 <div className="group">
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Current Year</label>
//                   <select
//                     value={student.year}
//                     onChange={(e) => handleInputChange('year', e.target.value)}
//                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-gray-50 hover:bg-white cursor-pointer"
//                   >
//                     <option>Freshman (1st Year)</option>
//                     <option>Sophomore (2nd Year)</option>
//                     <option>Junior (3rd Year)</option>
//                     <option>Senior (4th Year)</option>
//                   </select>
//                 </div>

//                 <div className="group">
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">GPA</label>
//                   <input
//                     type="text"
//                     value={student.gpa}
//                     onChange={(e) => handleInputChange('gpa', e.target.value)}
//                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-gray-50 hover:bg-white"
//                     placeholder="3.85"
//                   />
//                 </div>

//                 <div className="group">
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Enrollment Date</label>
//                   <input
//                     type="date"
//                     value={student.enrollmentDate}
//                     onChange={(e) => handleInputChange('enrollmentDate', e.target.value)}
//                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-gray-50 hover:bg-white"
//                   />
//                 </div>

//                 <div className="group">
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Expected Graduation</label>
//                   <input
//                     type="date"
//                     value={student.expectedGraduation}
//                     onChange={(e) => handleInputChange('expectedGraduation', e.target.value)}
//                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-gray-50 hover:bg-white"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="flex space-x-4 pt-6">
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 {loading ? (
//                   <>
//                     <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
//                     <span>Saving...</span>
//                   </>
//                 ) : (
//                   <>
//                     <Save className="w-5 h-5" />
//                     <span>{selectedProfileIndex !== null ? 'Update Profile' : 'Create Profile'}</span>
//                   </>
//                 )}
//               </button>
//               {profiles.length > 0 && (
//                 <button
//                   type="button"
//                   onClick={() => setShowForm(false)}
//                   disabled={loading}
//                   className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   Cancel
//                 </button>
//               )}
//             </div>
//           </form>
//         </div>
//       </div>
//     );
//   }

//   const currentProfile = profiles[selectedProfileIndex];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 p-4 py-8 relative overflow-hidden">
//       {/* Animated Background */}
//       <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
//         <div className="absolute top-10 left-20 w-64 h-64 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
//         <div className="absolute top-1/3 right-20 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-700"></div>
//         <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
//       </div>

//       {/* Profile Selector */}
//       {profiles.length > 1 && (
//         <div className="max-w-6xl mx-auto mb-6 relative">
//           <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-5 border border-white/20">
//             <label className="block text-sm font-bold text-gray-700 mb-3">Select Profile:</label>
//             <select
//               value={selectedProfileIndex}
//               onChange={(e) => handleViewProfile(parseInt(e.target.value))}
//               className="w-full md:w-80 px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-gray-50 hover:bg-white font-medium cursor-pointer"
//             >
//               {profiles.map((profile, index) => (
//                 <option key={profile.id} value={index}>
//                   {profile.name} - {profile.studentId}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//       )}

//       <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl max-w-6xl mx-auto overflow-hidden border border-white/20 relative">
//         {/* Header */}
//         <div className="h-40 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
//           <div className="absolute inset-0 bg-black/10"></div>
//           <div className="absolute inset-0" style={{
//             backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)',
//             backgroundSize: '32px 32px'
//           }}></div>
//         </div>
       
//         <div className="px-8 pb-8 relative">
//           {/* Profile Picture */}
//           <div className="relative -mt-20 mb-8">
//             <div className="relative inline-block group">
//               <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur-lg opacity-40 group-hover:opacity-60 transition"></div>
//               <img
//                 src={currentProfile.profilePic}
//                 alt="Profile"
//                 className="relative w-36 h-36 rounded-full border-4 border-white shadow-2xl object-cover ring-4 ring-indigo-100"
//               />
//             </div>
//             <div className="inline-block ml-6 align-bottom">
//               <h1 className="text-3xl font-bold text-gray-800 mb-1">{currentProfile.name}</h1>
//               <p className="text-lg text-indigo-600 font-semibold">{currentProfile.major || 'Major not specified'}</p>
//             </div>
//           </div>

//           {/* Profile Information Grid */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//             {/* Personal Information */}
//             <div className="space-y-5">
//               <div className="flex items-center space-x-2 mb-5">
//                 <div className="h-1 w-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded"></div>
//                 <h2 className="text-xl font-bold text-gray-800">Personal Information</h2>
//               </div>
             
//               <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 hover:shadow-md transition-shadow">
//                 <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl shadow-lg">
//                   <User className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <label className="text-sm text-gray-600 font-semibold">Full Name</label>
//                   <p className="text-base font-bold text-gray-800 mt-1">{currentProfile.name}</p>
//                 </div>
//               </div>

//               <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100 hover:shadow-md transition-shadow">
//                 <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-xl shadow-lg">
//                   <Mail className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <label className="text-sm text-gray-600 font-semibold">Email Address</label>
//                   <p className="text-base font-bold text-gray-800 mt-1">{currentProfile.email}</p>
//                 </div>
//               </div>

//               <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl border border-orange-100 hover:shadow-md transition-shadow">
//                 <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-3 rounded-xl shadow-lg">
//                   <Phone className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <label className="text-sm text-gray-600 font-semibold">Phone Number</label>
//                   <p className="text-base font-bold text-gray-800 mt-1">{currentProfile.phone || 'Not provided'}</p>
//                 </div>
//               </div>

//               <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl border border-purple-100 hover:shadow-md transition-shadow">
//                 <div className="bg-gradient-to-br from-purple-500 to-violet-600 p-3 rounded-xl shadow-lg">
//                   <Calendar className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <label className="text-sm text-gray-600 font-semibold">Date of Birth</label>
//                   <p className="text-base font-bold text-gray-800 mt-1">{formatDate(currentProfile.dob)}</p>
//                 </div>
//               </div>

//               <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl border border-red-100 hover:shadow-md transition-shadow">
//                 <div className="bg-gradient-to-br from-red-500 to-rose-600 p-3 rounded-xl shadow-lg">
//                   <MapPin className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <label className="text-sm text-gray-600 font-semibold">Address</label>
//                   <p className="text-base font-bold text-gray-800 mt-1">{currentProfile.address || 'Not provided'}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Academic Information */}
//             <div className="space-y-5">
//               <div className="flex items-center space-x-2 mb-5">
//                 <div className="h-1 w-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded"></div>
//                 <h2 className="text-xl font-bold text-gray-800">Academic Information</h2>
//               </div>
             
//               <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl border border-indigo-100 hover:shadow-md transition-shadow">
//                 <div className="bg-gradient-to-br from-indigo-500 to-blue-600 p-3 rounded-xl shadow-lg">
//                   <Hash className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <label className="text-sm text-gray-600 font-semibold">Student ID</label>
//                   <p className="text-base font-bold text-gray-800 mt-1">{currentProfile.studentId}</p>
//                 </div>
//               </div>

//               <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl border border-teal-100 hover:shadow-md transition-shadow">
//                 <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-3 rounded-xl shadow-lg">
//                   <BookOpen className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <label className="text-sm text-gray-600 font-semibold">Major / Program</label>
//                   <p className="text-base font-bold text-gray-800 mt-1">{currentProfile.major || 'Not specified'}</p>
//                 </div>
//               </div>

//               <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-cyan-50 to-sky-50 rounded-2xl border border-cyan-100 hover:shadow-md transition-shadow">
//                 <div className="bg-gradient-to-br from-cyan-500 to-sky-600 p-3 rounded-xl shadow-lg">
//                   <GraduationCap className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <label className="text-sm text-gray-600 font-semibold">Current Year</label>
//                   <p className="text-base font-bold text-gray-800 mt-1">{currentProfile.year}</p>
//                 </div>
//               </div>

//               <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl border border-yellow-100 hover:shadow-md transition-shadow">
//                 <div className="bg-gradient-to-br from-yellow-500 to-amber-600 p-3 rounded-xl shadow-lg">
//                   <Award className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <label className="text-sm text-gray-600 font-semibold">GPA</label>
//                   <p className="text-base font-bold text-gray-800 mt-1">
//                     {currentProfile.gpa ? `${currentProfile.gpa} / 4.0` : 'Not provided'}
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl border border-pink-100 hover:shadow-md transition-shadow">
//                 <div className="bg-gradient-to-br from-pink-500 to-rose-600 p-3 rounded-xl shadow-lg">
//                   <Calendar className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <label className="text-sm text-gray-600 font-semibold">Enrollment Date</label>
//                   <p className="text-base font-bold text-gray-800 mt-1">{formatDate(currentProfile.enrollmentDate)}</p>
//                 </div>
//               </div>

//               <div className="flex items-start space-x-4 p-4 bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl border border-emerald-100 hover:shadow-md transition-shadow">
//                 <div className="bg-gradient-to-br from-emerald-500 to-green-600 p-3 rounded-xl shadow-lg">
//                   <GraduationCap className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <label className="text-sm text-gray-600 font-semibold">Expected Graduation</label>
//                   <p className="text-base font-bold text-gray-800 mt-1">{formatDate(currentProfile.expectedGraduation)}</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4">
//             <button
//               onClick={() => handleEditProfile(selectedProfileIndex)}
//               className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
//             >
//               <User className="w-5 h-5" />
//               <span>Edit Profile</span>
//             </button>
//             {/* <button
//               onClick={handleCreateNew}
//               className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
//             >
//               <UserPlus className="w-5 h-5" />
//               <span>Create New Profile</span>
//             </button> */}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




import React, { useState, useEffect } from 'react';
import { User, Mail, Calendar, Camera, BookOpen, GraduationCap, Hash, Phone, MapPin, Award, Save, Sparkles } from 'lucide-react';
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const API_BASE_URL = 'http://localhost:8000/api';

  const initialStudentState = {
    name: '',
    email: '',
    dob: '',
    phone: '',
    studentId: '',
    major: '',
    year: 'Freshman (1st Year)',
    gpa: '',
    address: '',
    enrollmentDate: '',
    expectedGraduation: '',
    profilePic: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop'
  };

  const [student, setStudent] = useState(initialStudentState);
  const [profiles, setProfiles] = useState([]);
  const [selectedProfileIndex, setSelectedProfileIndex] = useState(null);
  const [showForm, setShowForm] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/students`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch profiles');
      }
      
      const data = await response.json();
      setProfiles(data);
      
      if (data.length > 0) {
        setShowForm(false);
        setSelectedProfileIndex(0);
      }
    } catch (err) {
      console.error('Error fetching profiles:', err);
      setProfiles([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setStudent(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setStudent(prev => ({ ...prev, profilePic: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!student.name || !student.email || !student.studentId) {
      alert('Please fill in all required fields (Name, Email, Student ID)');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (selectedProfileIndex !== null && profiles[selectedProfileIndex]) {
        // Update existing profile
        const profileId = profiles[selectedProfileIndex].id;
        
        const response = await fetch(`${API_BASE_URL}/students/${profileId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(student)
        });

        if (!response.ok) throw new Error('Failed to update profile');

        alert('Profile updated successfully!');
        navigate("/");
      } else {
        // Create new profile
        const response = await fetch(`${API_BASE_URL}/students`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(student)
        });

        if (!response.ok) throw new Error('Failed to create profile');

        alert('Profile created successfully!');
        navigate("/");
      }
    } catch (err) {
      console.error('Error saving profile:', err);
      setError('Failed to save profile. Please try again.');
      alert('Failed to save profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNew = () => {
    setStudent(initialStudentState);
    setSelectedProfileIndex(null);
    setShowForm(true);
    setError(null);
  };

  const handleEditProfile = (index) => {
    setStudent(profiles[index]);
    setSelectedProfileIndex(index);
    setShowForm(true);
    setError(null);
  };

  const handleViewProfile = (index) => {
    setSelectedProfileIndex(index);
    setShowForm(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading && profiles.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-600 font-semibold">Loading profiles...</p>
        </div>
      </div>
    );
  }

  if (showForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 p-4 py-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-700"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl max-w-4xl mx-auto p-8 relative border border-white/20">
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-4 shadow-lg transform hover:scale-110 transition-transform">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {selectedProfileIndex !== null ? 'Edit Student Profile' : 'Create Student Profile'}
            </h1>
            <p className="text-gray-600">Fill in your details to get started</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex flex-col items-center mb-6">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur opacity-30 group-hover:opacity-50 transition"></div>
                <img
                  src={student.profilePic}
                  alt="Profile"
                  className="relative w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover"
                />
                <label className="absolute bottom-0 right-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full p-3 cursor-pointer hover:from-indigo-700 hover:to-purple-700 transition shadow-xl transform hover:scale-110">
                  <Camera className="w-5 h-5 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="text-sm text-gray-500 mt-3 font-medium">Click camera to upload photo</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-5">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="h-1 w-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded"></div>
                  <h3 className="text-xl font-bold text-gray-800">Personal Information</h3>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={student.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-gray-50 hover:bg-white"
                    placeholder="Enter full name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={student.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-gray-50 hover:bg-white"
                    placeholder="example@university.edu"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={student.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-gray-50 hover:bg-white"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth</label>
                  <input
                    type="date"
                    value={student.dob}
                    onChange={(e) => handleInputChange('dob', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-gray-50 hover:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                  <textarea
                    value={student.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    rows="3"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-gray-50 hover:bg-white resize-none"
                    placeholder="Enter full address"
                  />
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="h-1 w-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded"></div>
                  <h3 className="text-xl font-bold text-gray-800">Academic Information</h3>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Student ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={student.studentId}
                    onChange={(e) => handleInputChange('studentId', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-gray-50 hover:bg-white"
                    placeholder="STU2024001"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Major / Program</label>
                  <input
                    type="text"
                    value={student.major}
                    onChange={(e) => handleInputChange('major', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-gray-50 hover:bg-white"
                    placeholder="Computer Science"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Current Year</label>
                  <select
                    value={student.year}
                    onChange={(e) => handleInputChange('year', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-gray-50 hover:bg-white cursor-pointer"
                  >
                    <option>Freshman (1st Year)</option>
                    <option>Sophomore (2nd Year)</option>
                    <option>Junior (3rd Year)</option>
                    <option>Senior (4th Year)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">GPA</label>
                  <input
                    type="text"
                    value={student.gpa}
                    onChange={(e) => handleInputChange('gpa', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-gray-50 hover:bg-white"
                    placeholder="3.85"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Enrollment Date</label>
                  <input
                    type="date"
                    value={student.enrollmentDate}
                    onChange={(e) => handleInputChange('enrollmentDate', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-gray-50 hover:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Expected Graduation</label>
                  <input
                    type="date"
                    value={student.expectedGraduation}
                    onChange={(e) => handleInputChange('expectedGraduation', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-gray-50 hover:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex space-x-4 pt-6">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    <span>{selectedProfileIndex !== null ? 'Update Profile' : 'Create Profile'}</span>
                  </>
                )}
              </button>
              {profiles.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  disabled={loading}
                  className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    );
  }

  const currentProfile = profiles[selectedProfileIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 p-4 py-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-20 w-64 h-64 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/3 right-20 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-700"></div>
        <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      {profiles.length > 1 && (
        <div className="max-w-6xl mx-auto mb-6 relative">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-5 border border-white/20">
            <label className="block text-sm font-bold text-gray-700 mb-3">Select Profile:</label>
            <select
              value={selectedProfileIndex}
              onChange={(e) => handleViewProfile(parseInt(e.target.value))}
              className="w-full md:w-80 px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-gray-50 hover:bg-white font-medium cursor-pointer"
            >
              {profiles.map((profile, index) => (
                <option key={profile.id} value={index}>
                  {profile.name} - {profile.studentId}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl max-w-6xl mx-auto overflow-hidden border border-white/20 relative">
        <div className="h-40 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }}></div>
        </div>
       
        <div className="px-8 pb-8 relative">
          <div className="relative -mt-20 mb-8">
            <div className="relative inline-block group">
              <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur-lg opacity-40 group-hover:opacity-60 transition"></div>
              <img
                src={currentProfile.profilePic}
                alt="Profile"
                className="relative w-36 h-36 rounded-full border-4 border-white shadow-2xl object-cover ring-4 ring-indigo-100"
              />
            </div>
            <div className="inline-block ml-6 align-bottom">
              <h1 className="text-3xl font-bold text-gray-800 mb-1">{currentProfile.name}</h1>
              <p className="text-lg text-indigo-600 font-semibold">{currentProfile.major || 'Major not specified'}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="space-y-5">
              <div className="flex items-center space-x-2 mb-5">
                <div className="h-1 w-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded"></div>
                <h2 className="text-xl font-bold text-gray-800">Personal Information</h2>
              </div>
             
              <InfoCard icon={User} label="Full Name" value={currentProfile.name} gradient="from-blue-500 to-indigo-600" bg="from-blue-50 to-indigo-50" border="border-blue-100" />
              <InfoCard icon={Mail} label="Email Address" value={currentProfile.email} gradient="from-green-500 to-emerald-600" bg="from-green-50 to-emerald-50" border="border-green-100" />
              <InfoCard icon={Phone} label="Phone Number" value={currentProfile.phone || 'Not provided'} gradient="from-orange-500 to-amber-600" bg="from-orange-50 to-amber-50" border="border-orange-100" />
              <InfoCard icon={Calendar} label="Date of Birth" value={formatDate(currentProfile.dob)} gradient="from-purple-500 to-violet-600" bg="from-purple-50 to-violet-50" border="border-purple-100" />
              <InfoCard icon={MapPin} label="Address" value={currentProfile.address || 'Not provided'} gradient="from-red-500 to-rose-600" bg="from-red-50 to-rose-50" border="border-red-100" />
            </div>

            <div className="space-y-5">
              <div className="flex items-center space-x-2 mb-5">
                <div className="h-1 w-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded"></div>
                <h2 className="text-xl font-bold text-gray-800">Academic Information</h2>
              </div>
             
              <InfoCard icon={Hash} label="Student ID" value={currentProfile.studentId} gradient="from-indigo-500 to-blue-600" bg="from-indigo-50 to-blue-50" border="border-indigo-100" />
              <InfoCard icon={BookOpen} label="Major / Program" value={currentProfile.major || 'Not specified'} gradient="from-teal-500 to-cyan-600" bg="from-teal-50 to-cyan-50" border="border-teal-100" />
              <InfoCard icon={GraduationCap} label="Current Year" value={currentProfile.year} gradient="from-cyan-500 to-sky-600" bg="from-cyan-50 to-sky-50" border="border-cyan-100" />
              <InfoCard icon={Award} label="GPA" value={currentProfile.gpa ? `${currentProfile.gpa} / 4.0` : 'Not provided'} gradient="from-yellow-500 to-amber-600" bg="from-yellow-50 to-amber-50" border="border-yellow-100" />
              <InfoCard icon={Calendar} label="Enrollment Date" value={formatDate(currentProfile.enrollmentDate)} gradient="from-pink-500 to-rose-600" bg="from-pink-50 to-rose-50" border="border-pink-100" />
              <InfoCard icon={GraduationCap} label="Expected Graduation" value={formatDate(currentProfile.expectedGraduation)} gradient="from-emerald-500 to-green-600" bg="from-emerald-50 to-green-50" border="border-emerald-100" />
            </div>
          </div>

          <button
            onClick={() => handleEditProfile(selectedProfileIndex)}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
          >
            <User className="w-5 h-5" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon: Icon, label, value, gradient, bg, border }) {
  return (
    <div className={`flex items-start space-x-4 p-4 bg-gradient-to-br ${bg} rounded-2xl border ${border} hover:shadow-md transition-shadow`}>
      <div className={`bg-gradient-to-br ${gradient} p-3 rounded-xl shadow-lg`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="flex-1">
        <label className="text-sm text-gray-600 font-semibold">{label}</label>
        <p className="text-base font-bold text-gray-800 mt-1">{value}</p>
      </div>
    </div>
  );
}