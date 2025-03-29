import { useState } from 'react'
import { useAuthStore } from '../store/useAuthStore';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { calculatePasswordStrength } from '../lib/passwordStrength';
import toast from 'react-hot-toast';

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false); 
  const [formData, setFormData] = useState({
    EMAIL: '',
    PASSWORD: 'password',
    ConfirmPassword: '',
    USERNAME: '', 
  });
  const [passwordStrength, setPasswordStrength] = useState(0);

  const { signup, isSigningUp } = useAuthStore();

  const validateForm = () => {
    if (!formData.EMAIL.trim()) return toast.error('Email is required');
    if (!formData.PASSWORD.trim()) return toast.error('Password is required');
    if (!formData.USERNAME.trim()) return toast.error('Username is required');
    if (formData.PASSWORD.length < 8) return toast.error('Password must be at least 8 characters long');
    if (formData.USERNAME.length < 3) return toast.error('Username must be at least 3 characters long')
    if (formData.PASSWORD !== formData.ConfirmPassword) return toast.error('Passwords do not match');
   
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validForm = validateForm();
    if (validForm === true) signup(formData);
  };  

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setFormData({ ...formData, PASSWORD: newPassword });
    setPasswordStrength(calculatePasswordStrength(newPassword));
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side Column */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          {/* Heading Section */}
          <div className="flex flex-col items-center gap-2 group mb-6">
            <h1 className="text-2xl font-bold mt-2">Create Account</h1>
            <p className="text-base-content/50">Fill out the fields below to get started</p>
          </div>
  
          {/* Form Section */}
          <div className="w-full">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Email */}
              <div className="flex flex-col gap-2 mb-4">
                <label className="text-sm font-medium">Email</label>
                <div className="input input-bordered flex items-center gap-2 w-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="h-4 w-4 opacity-70"
                  >
                    <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
                    <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
                  </svg>
                  <input
                    type="text"
                    className="w-full bg-transparent outline-none"
                    placeholder="Email"
                    value={formData.EMAIL}
                    onChange={(e) => setFormData({ ...formData, EMAIL: e.target.value })}
                  />
                </div>
              </div>

              {/* Username */}
              <div className="flex flex-col gap-2 mb-4">
                <label className="text-sm font-medium">Username</label>
                <div className="input input-bordered flex items-center gap-2 w-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="h-4 w-4 opacity-70">
                    <path
                      d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12.735 14c.618 0 1.093-.561.872-1.139a6.002 6.002 0 0 0-11.215 0c-.22.578.254 1.139.872 1.139h9.47Z" />
                  </svg>
                  <input
                    type="text"
                    className="w-full bg-transparent outline-none"
                    placeholder="Username"
                    value={formData.USERNAME}
                    onChange={(e) => setFormData({ ...formData, USERNAME: e.target.value })}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2 mb-4">
                <label className="text-sm font-medium">Password</label>
                <div className="input input-bordered flex items-center gap-2 w-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="h-4 w-4 opacity-70">
                    <path
                      fillRule="evenodd"
                      d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
                      clipRule="evenodd" />
                  </svg>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    className="w-full bg-transparent outline-none"
                    value={formData.PASSWORD}
                    onChange={handlePasswordChange} // Use the new handler
                  />
                  <button 
                    type="button" 
                    className="relative inset-y-0 size-5 right-0 flex items-center text-base-content/60" 
                    onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>

                {/* Password Strength Indicator */}
                {formData.Password === "" ? (
                  <div></div>
                ) : (
                  <>
                    <p>Password Strength</p>
                    <progress 
                      className={`progress w-full ${
                        passwordStrength < 40
                          ? "progress-error"
                          : passwordStrength < 80
                          ? "progress-warning"
                          : "progress-success"
                      }`} 
                      value={passwordStrength} 
                      max="100">
                    </progress>
                  </>
                )}
              </div>

              {/* Confirm Password */}
              <div className="flex flex-col gap-2 mb-4">
                <label className="text-sm font-medium">Confirm Password</label>
                <div className="input input-bordered flex items-center gap-2 w-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="h-4 w-4 opacity-70">
                    <path
                      fillRule="evenodd"
                      d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
                      clipRule="evenodd" />
                  </svg>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Confirm Password"
                    className="w-full bg-transparent outline-none grow"
                    value={formData.ConfirmPassword}
                    onChange={(e) => setFormData({ ...formData, ConfirmPassword: e.target.value })}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div>
                <button 
                  type="submit"
                  onClick={handleSubmit}
                  className="btn btn-primary w-full" 
                  disabled={isSigningUp}>
                    {isSigningUp ? (
                      <>
                        <Loader2 className="size-5 animate-spin" />
                        ...
                      </>
                    ) : (
                      "Create Account"
                    )}
                </button>
              </div>

            </form>

            <div className="text-center mt-5">
              <p className="text-base-content/60"> 
                  I already have an account!{" "}
                  <Link to="/login" className="link-primary">
                    Sign In
                  </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side Column */}
      <div className="flex flex-col justify-center overflow-hidden min-h min-w relative items-center p-6 sm:p-12 bg-base-300">
        {/* Additional Content can be added here */}
      </div>
    </div>
  );
};

export default SignupPage;
