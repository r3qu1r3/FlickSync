
import { Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';

import HomePage from './pages/HomePage';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';

import { useAuthStore } from './store/useAuthStore';

const App = () => {
  const { authUser, checkAuth, isCheckingAuth, connectSocket } = useAuthStore();

  useEffect(() => { 
    checkAuth();

  }, [checkAuth]);

  if (isCheckingAuth && !authUser) {
    return (
      <div data-theme="dark" className='flex items-center bg-base-100 justify-center h-screen'> 
        <progress className="progress w-56"></progress> 
      </div>
    )
  }

  return (
    <div data-theme="silk">
        <Routes> 
          <Route path="/" element={ authUser ? <HomePage/> : <Navigate to="/login" /> } />
          <Route path="/signup" element={ !authUser ? <SignupPage/> : <Navigate to="/" /> } />
          <Route path="/login" element={!authUser ? <LoginPage/> : <Navigate to="/" /> } />
          <Route path="/profile" element={ authUser ? <ProfilePage/> : <Navigate to="/login" /> } />
        </Routes>

        <Toaster />
    </div>
  );
};

export default App;
