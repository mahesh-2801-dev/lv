// UserProfile.js - Example component to access session data
import React from 'react';
import { useAuth } from './AuthContext';

const UserProfile = () => {
  const { user, userEmail, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="p-4 bg-yellow-100 border border-yellow-400 rounded">
        <p>Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">User Profile</h2>
      
      <div className="space-y-3">
        <div>
          <strong>Email:</strong> {userEmail}
        </div>
        
        {user && (
          <>
            <div>
              <strong>Name:</strong> {user.name || 'Not provided'}
            </div>
            <div>
              <strong>User ID:</strong> {user.id || user._id}
            </div>
          </>
        )}
        
        <div className="mt-4 p-3 bg-blue-50 rounded">
          <p className="text-sm text-blue-700">
            This email is stored in session and will persist until logout.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;