// import FeatureIcon from "../assets/images/svgs/bb/feature.svg";
// import DashboardIcon from "../assets/images/dashboard-icon.svg";
// import EmployeeIcon from "../assets/images/employee-icon.svg";
// import CompanyIcon from "../assets/images/company-icon.svg";
// import LoanIcon from "../assets/images/loan-icon.svg";
// import ReportIcon from "../assets/images/report-icon.svg";

// import SupportIcon from "../assets/images/support-icon.svg";

// import dashboardIcon from "../assets/images/icons/dashboard_icon.svg";
import msmeIcon from "../assets/images/icons/msme_icon.svg";
import loanIcon from "../assets/images/icons/loan_icon.svg";
import reportIcon from "../assets/images/icons/report_icon.svg";

import { LayoutDashboard, Store, IdCard, ClipboardPlus } from "lucide-react";

import { UserRole } from "../enums/roles";

export const menu = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    userAccess: [
      UserRole.ADMIN,
      UserRole.USER,
      UserRole.SUPER_ADMIN,
      UserRole.MAKER,
    ],
    path: "/dashboard",
  },

  {
    name: "MSME",
    icon: Store,
    userAccess: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MAKER],
    subMenu: [
      {
        name: "Register",
        icon: msmeIcon,
        userAccess: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MAKER],
        path: "/register-msme",
      },

      {
        name: "List",
        icon: msmeIcon,
        userAccess: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
        path: "/msme-list",
      },
    ],
  },
  {
    name: "Loan Services",
    icon: IdCard,
    userAccess: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MAKER],
    subMenu: [
      {
        name: "Requests",
        icon: loanIcon,
        userAccess: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
        path: "/loan-list",
      },
      {
        name: "Approvals",
        icon: loanIcon,
        userAccess: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
        path: "/loan-approval",
      },
      {
        name: "Release",
        icon: loanIcon,
        userAccess: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
        path: "/loan-released",
      },
      {
        name: "Disbursement",
        icon: loanIcon,
        userAccess: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
        path: "/loan-dispursed",
      },
    ],
  },
  {
    name: "Report",
    icon: ClipboardPlus,
    userAccess: [UserRole.ADMIN, UserRole.SUPER_ADMIN, ],
    subMenu: [
      {
        name: "Loan Status Report",
        icon: reportIcon,
        userAccess: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
        path: "/loan-status-reports",
      },
      {
        name: "Loan Repayment Report",
        icon: reportIcon,
        userAccess: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
        path: "/loan-repayment-reports",
      },
    ],
  },
];
