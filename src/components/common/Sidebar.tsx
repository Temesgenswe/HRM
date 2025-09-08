import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Anchor,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useTransactionCounts } from "../../hooks/useTransactionCounts";

// Import icons for the sidebar

import allFolderIcon from "../../assets/images/svgs/remit//folder-icon.svg";
import successFolderIcon from "../../assets/images/svgs/remit/success-folder-icon.svg";
import pendingFolderIcon from "../../assets/images/svgs/remit/pending-folder-icon.svg";
import rejectedFolderIcon from "../../assets/images/svgs/remit/rejected-folder-icon.svg";
import decisionIcon from "../../assets/images/svgs/remit/decision-manger-icon.svg";
import toBOAIcon from "../../assets/images/svgs/remit/to-boa-icon.svg";
import toOtherBankIcon from "../../assets/images/svgs/remit/to-other-icon.svg";

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isAdminDropdownOpen, setIsAdminDropdownOpen] = useState(false);

  // Get transaction counts
  const { decisionManagerTransactions, isLoading } = useTransactionCounts();

  // Format numbers for display
  const formatCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: allFolderIcon,
      path: "/dashboard",
      count: formatCount(decisionManagerTransactions),
      roles: ["admin", "user"],
    },
    {
      id: "all-transactions",
      label: "All Transactions",
      icon: allFolderIcon,
      path: "/dashboard/all-transactions",
      count: formatCount(decisionManagerTransactions),
      roles: ["admin", "user"],
    },
    {
      id: "successful-transactions",
      label: "Successful Transactions",
      icon: successFolderIcon,
      path: "/dashboard/successful-transactions",
      count: formatCount(decisionManagerTransactions),
      roles: ["admin", "user"],
    },
    {
      id: "pending-transactions",
      label: "Pending Transactions",
      icon: pendingFolderIcon,
      path: "/dashboard/pending-transactions",
      count: formatCount(decisionManagerTransactions),
      roles: ["admin", "user"],
    },
    {
      id: "to-boa-customer",
      label: "To BOA Customer",
      icon: toBOAIcon,
      path: "/dashboard/to-boa-customer",
      count: formatCount(decisionManagerTransactions),
      roles: ["admin", "user"],
    },
    {
      id: "to-other-bank",
      label: "To Other Bank",
      icon: toOtherBankIcon,
      path: "/dashboard/to-other-bank",
      count: formatCount(decisionManagerTransactions),
      roles: ["admin", "user"],
    },
    {
      id: "decision-manager-transactions",
      label: "Under Decision Manager",
      icon: decisionIcon,
      path: "/dashboard/decision-manager-transactions",
      count: formatCount(decisionManagerTransactions),
      roles: ["admin", "user"],
    },
    {
      id: "rejected-transactions",
      label: "Rejected Transactions",
      icon: rejectedFolderIcon,
      path: "/dashboard/rejected-transactions",
      count: formatCount(decisionManagerTransactions),
      roles: ["admin", "user"],
    },
  ];

  // Show all menu items to all authenticated users
  const filteredMenuItems = token ? menuItems : [];

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMobileOpen(false);
  };

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-[60] p-2 bg-[#03522D] text-white rounded-[5px]"
      >
        {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <div
        className={`
        fixed lg:relative top-0 left-0 h-full bg-[#FCFAF3] z-50 flex flex-col
        transition-all duration-300 ease-in-out shadow-lg overflow-hidden
        ${isCollapsed ? "w-16" : "w-80"}
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        {/* Header */}
        <div className="px-4 py-4 border-b border-[#ECAB22] h-24 flex items-center flex-shrink-0">
          <div className="flex items-center justify-between w-full">
            {!isCollapsed && (
              <div className="flex items-center gap-3">
                <Anchor className="w-8 h-8 flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[#03522D] font-bold text-lg">
                    HRMS Project Starter
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-[#03522D] text-sm font-medium">
                      Super Admin
                    </span>
                    <button
                      onClick={() =>
                        setIsAdminDropdownOpen(!isAdminDropdownOpen)
                      }
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <ChevronDown size={12} className="text-[#03522D]" />
                    </button>
                  </div>
                </div>
              </div>
            )}
            <button
              onClick={onToggle}
              className="hidden lg:block p-1 hover:bg-gray-100 rounded-[5px]"
            >
              {isCollapsed ? (
                <ChevronRight size={16} />
              ) : (
                <ChevronLeft size={16} />
              )}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav
          className="flex-1 overflow-y-auto"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <style>
            {`
              nav::-webkit-scrollbar {
                display: none;
              }
            `}
          </style>
          <ul className="space-y-2 px-4 py-2">
            {filteredMenuItems.map((item) => {
              const active = isActive(item.path);

              return (
                <li
                  key={item.id}
                  className={`${
                    active ? "border-l-2 border-[#F1AB15]" : "mb-1"
                  }`}
                >
                  <button
                    onClick={() => handleNavigation(item.path)}
                    className={`
                      w-full flex items-center justify-between h-12 px-4 rounded-[5px]
                      transition-colors duration-200 text-sm relative
                      ${
                        active
                          ? "bg-white text-[#000000] font-semibold shadow-[0px_2px_2px_0px_#F1AB15] w-[263px] h-[48px] rounded-r-[14px] opacity-100 gap-[6px] py-[15px] px-[20px]"
                          : "text-[#707070] hover:bg-[#F3D38E] hover:text-[#686868] font-medium"
                      }
                      ${isCollapsed ? "justify-center" : ""}
                    `}
                  >
                    {/* Active indicator bar */}
                    {active && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-l-[14px]"></div>
                    )}

                    <div className="flex items-center gap-3">
                      <img
                        src={item.icon}
                        alt={item.label}
                        className="w-[20px] h-[20px] flex-shrink-0"
                      />
                      {!isCollapsed && item.label}
                    </div>

                    {/* Transaction count */}
                    {!isCollapsed && (
                      <span
                        className={`text-sm px-2 py-1 bg-[#F7F7F7] rounded-full font-medium ${
                          active ? "text-[#F1AB15]" : "text-[#707070]"
                        }`}
                      >
                        {item.label !== "Dashboard" &&
                          (isLoading ? "..." : item.count)}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        {/* Powered by */}
        {!isCollapsed && (
          <div className="flex px-4 mt-auto w-full h-auto rounded-[14px]">
            <Anchor className="w-full h-28 object-cover" />
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;
