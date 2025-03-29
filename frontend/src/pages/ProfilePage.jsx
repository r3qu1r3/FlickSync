import { useState } from "react";
import { Link } from "react-router-dom"; // Import Link for navigation
import { useAuthStore } from '../store/useAuthStore';
import { User, Mail, Minimize2, KeyRound } from "lucide-react"; // Import LogOut icon for the exit button

const ProfilePage = () => {
  const [selectedTab, setSelectedTab] = useState("my-account");

  return (
    <div className="min-h-screen flex">
      {/* Sidebar Navigation */}
      <div className="w-80 bg-base-200 p-6 border-base-320 relative"> 
        <h2 className="text-xl font-bold mb-4">Profile Settings</h2>
        {/* Account Settings Category */}
        <div className="mb-4 pt-6">
          <h3 className="text-lg font-semibold mb-2 text-base-content/50">Account Settings</h3>
          <ul className="space-y-1">
            <li>
              <button
                className={`w-full text-left p-2 rounded-lg transition duration-300 ease-in-out transform ${
                  selectedTab === "my-account" ? "bg-base-content/20 text-base shadow-lg scale-105" : "hover:bg-base-300"
                }`}
                onClick={() => setSelectedTab("my-account")}
              >
                My Account
              </button>
            </li>
            <li>
              <button
                className={`w-full text-left p-2 rounded-lg transition duration-300 ease-in-out transform ${
                  selectedTab === "security" ? "bg-base-content/20 text-base shadow-lg scale-105" : "hover:bg-base-300"
                }`}
                onClick={() => setSelectedTab("security")}
              >
                Security
              </button>
            </li>
          </ul>
        </div>

        {/* Line Separator */}
        <hr className="mb-4 border-base-content/20" />

        {/* Notification Settings Category */}
        <div>
          <h3 className="text-lg font-semibold mb-2 text-base-content/50">Notification Settings</h3>
          <ul className="space-y-1">
            <li>
              <button
                className={`w-full text-left p-2 rounded-lg transition duration-300 ease-in-out transform ${
                  selectedTab === "notifications" ? "bg-primary text-white shadow-lg scale-105" : "hover:bg-base-300"
                }`}
                onClick={() => setSelectedTab("notifications")}
              >
                Notifications
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-8 flex items-start justify-left bg-base-100">
        <button type="button">
          <Link to="/" className="absolute top-6 right-6 flex items-center text-base-content text-base-content:hover">
            <Minimize2 className="h-5 w-5 mr-1" />
          </Link>
        </button>
        {selectedTab === "my-account" && <MyAccount />}
      </div>
    </div>
  );
};

const MyAccount = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { authUser } = useAuthStore();

  return (
    <div className="relative card max-w w-full bg-base-300 shadow-lg mt-20 rounded-t-lg">
      <figure className="h-8 bg-primary rounded-t-lg"></figure>
      <div className="card-body p-6">

        {/* User Information Container */}
        <div className="flex flex-row"> {/* Flex container for avatar and username */}

          {/* Avatar */}
          <div className="relative -translate-y-1/3 w-32 h-32">
            <img
              src="https://via.placeholder.com/80"
              alt=""
              className="w-32 h-32 rounded-full border border-white bg-base-100 shadow-lg"
            />
          </div>

          {/* Username next to the avatar */}
          <h1 className="ml-5 mt-8 relative text-2xl font-bold">{authUser.Username}</h1>
        </div>

        {/* User Information Fields */}
        <div className="relative card bg-base-100">
          <div className="card-body p-6">
            <div className="space-y-4 w-full">

              {/* Email */}
              <div className="flex flex-col gap-2 mb-4">
                <label className="text-sm font-medium">Email</label>
                <div className="input input-bordered flex items-center gap-2 w-full">
                  <Mail className="h-4 w-4 opacity-70" />
                  <input
                    type="text"
                    className="w-full bg-transparent outline-none"
                    value={authUser.Email}
                    disabled={true}
                  />
                </div>
              </div>

              {/* Username (optional, since it's already displayed above) */}
              <div className="flex flex-col gap-2 mb-4">
                <label className="text-sm font-medium">Username</label>
                <div className="input input-bordered flex items-center gap-2 w-full">
                  <User className="h-4 w-4 opacity-70" />
                  <input
                    type="text"
                    className="w-full bg-transparent outline-none"
                    value={authUser.Username}
                    disabled={true}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2 mb-4">
                <label className="text-sm font-medium">Password</label>
                <div className="input input-bordered flex items-center gap-2 w-full">
                  <KeyRound className="h-4 w-4 opacity-70" />
                  <input
                    type={showPassword? "text" : "password"}
                    className="w-full bg-transparent outline-none"
                    value={"password"}
                    disabled={true}
                  />
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
