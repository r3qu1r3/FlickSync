import { useAuthStore } from '../../store/useAuthStore.js';
import { User, LogOut, Circle } from 'lucide-react';
import { Link } from 'react-router-dom'

const ProfileContainer = () => {
  const { authUser, logout } = useAuthStore(); // Assuming you have logout function in your auth store

  const handleLogout = () => {
    logout(); 
  };


  return (
    <div className="mt-auto p-4 bg-base-100 border-t border-base-300 flex items-center justify-between">
      {/* User Information and Avatar */}
      <div className="flex items-center relative">
        <img
          src="https://via.placeholder.com/80" // Placeholder for avatar
          alt=""
          className="w-12 h-12 rounded-full border border-white bg-base-200 shadow-md mr-4"
        />
    
        <div>
          <h3 className="text-xl font-bold">{authUser.Username}</h3>
          <p className="text-sm text-gray-600">{"Online"}</p>
        </div>
      </div>

      {/* Profile Settings Button */}

      <div
        className="flex items-center text-primary hover:text-primary/80"
      >
          {authUser ? (
            <>
              {/* Profile Button */}
              <Link to="/profile">
                <button className="p-2 rounded-lg hover:bg-primary/20 transition">
                  <User className="w-6 h-6" />
                </button>
              </Link>
            </>
          ) : (
            /* Show Login Button ONLY if user is NOT logged in */
            <Link to="/login">
              <button className="p-2 rounded-lg hover:bg-primary/20 transition">
                <LogIn className="w-6 h-6" />
              </button>
            </Link>
          )}
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="flex items-center p-2 rounded-lg text-red-500 hover:bg-red-500/20"
      >
        <LogOut className="h-5 w-5 mr-1" />
      </button>
    </div>
  );
};

export default ProfileContainer;
