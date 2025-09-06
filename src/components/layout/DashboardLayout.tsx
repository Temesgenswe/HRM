import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../common/Sidebar";

import { LogOut, User, ArrowDown, ArrowUp } from "lucide-react";
import Footer from "./Footer";
import { useAuth } from "../../context/AuthContext";
import { Toaster } from "sonner";

const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const { user, logout } = useAuth();

  console.log("user", user);

  // Add safety check for user data
  if (!user) {
    return (
      <div className="flex h-screen bg-gray-50 items-center justify-center">
        <div className="text-center">
          <div className="animate-spin inline-block w-8 h-8 border-2 border-[#03522D] border-t-transparent rounded-full"></div>
          <p className="mt-2 text-gray-600">Loading user data...</p>
        </div>
      </div>
    );
  }

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  return (
    <div className="flex h-screen bg-[#FCFAF3] overflow-hidden">
      <Sidebar isCollapsed={isCollapsed} onToggle={toggleSidebar} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-[#FCFAF3] border-b border-[#E3E3E3] px-6 h-16 flex items-center justify-end flex-shrink-0">
          <div className="flex items-center justify-end">
            {/* User Profile */}
            <div className="relative">
              <div
                onMouseEnter={() => setIsUserDropdownOpen(true)}
                onMouseLeave={() => setIsUserDropdownOpen(false)}
                className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 bg-[#F1AB15] rounded-full flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900">
                    {user ? ` ${user.firstname}` : "Loading..."}
                  </p>
                  <p className="text-xs text-gray-500">
                    {user ? user.role : "Loading..."}
                  </p>
                </div>
                {isUserDropdownOpen ? (
                  <ArrowUp size={16} className="text-gray-400" />
                ) : (
                  <ArrowDown size={16} className="text-gray-400" />
                )}
              </div>

              {/* Dropdown Menu */}
              {isUserDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50"
                  onMouseEnter={() => setIsUserDropdownOpen(true)}
                  onMouseLeave={() => setIsUserDropdownOpen(false)}
                >
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    <LogOut size={16} className="mr-2" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-2">
          <Outlet />
        </main>
        <Toaster
          position="top-right"
          richColors
          duration={3000}
          theme="dark"
        />

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default DashboardLayout;
