import { useState, useCallback } from 'react'
import { useAuthStore } from '../store/useAuthStore';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';  

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false); 

  const [formData, setFormData] = useState({
    USERNAME: '',
    PASSWORD: 'password', 
  });

  const { login, isLoggingIn } = useAuthStore(); 

  const validateForm = () => {
    if (!formData.USERNAME) return toast.error('Username is required'); 
    if (!formData.PASSWORD) return toast.error('Password is required');

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validForm = validateForm();

    if (validForm===true) login(formData);
  };  

  return (
    <div className="min-h-screen w-full flex justify-center items-center">      
      <div className="w-full max-w-xl space-y-10"> {/* Increased max-width */}
        
        {/* Heading Section */}
        <div className="flex flex-col items-center gap-2 group mb-8">
          <h1 className="text-3xl font-bold text-primary mt-2">Welcome Back</h1> {/* Increased text size */}
          <p className="text-lg text-base-content/50">Fill out the fields below to sign in</p> {/* Increased text size */}
        </div>

        {/* Form Section */}
        <div className="w-full bg-base-200 rounded-xl px-16 py-12"> {/* Increased padding */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">

            {/* Username */}
            <div className="flex flex-col gap-2 mb-4">
              <label className="text-lg font-medium">Username</label> {/* Increased text size */}
              <div className="input input-bordered flex items-center gap-2 w-full h-12"> {/* Increased height */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="h-5 w-5 opacity-70">
                  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12.735 14c.618 0 1.093-.561.872-1.139a6.002 6.002 0 0 0-11.215 0c-.22.578.254 1.139.872 1.139h9.47Z" />
                </svg>
                <input
                  type="text"
                  className="w-full bg-transparent outline-none text-lg" 
                  placeholder="Username"
                  value={formData.USERNAME}
                  onChange={(e) => setFormData({ ...formData, USERNAME: e.target.value })}
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2 mb-4">
              <label className="text-lg font-medium">Password</label> {/* Increased text size */}
              <div className="input input-bordered flex items-center gap-2 w-full h-12"> {/* Increased height */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="h-5 w-5 opacity-70">
                  <path
                    fillRule="evenodd"
                    d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
                    clipRule="evenodd" />
                </svg>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-full bg-transparent outline-none text-lg" 
                  value={formData.PASSWORD}
                  onChange={(e) => setFormData({ ...formData, PASSWORD: e.target.value })}
                />
                <button type="button" className="size-6 flex items-center text-base-content/60" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button 
                type="submit"
                onClick={handleSubmit}
                className="btn btn-primary w-full h-14 text-lg" disabled={isLoggingIn}> {/* Increased height & text size */}
                  {isLoggingIn ? (
                    <>
                      <Loader2 className="size-6 animate-spin" />
                      ...
                    </>
                  ) : (
                    "Log in"
                  )}
              </button>
            </div>
          </form>

          <div className="text-center mt-6">
            <p className="text-lg text-base-content/60"> {/* Increased text size */}
                I don't have an account!{" "}
                <Link to="/signup" className="link-primary text-lg"> {/* Increased text size */}
                  Sign Up
                </Link>
            </p>
          </div>
        </div>
      </div>
    </div>

  )
}

export default LoginPage
