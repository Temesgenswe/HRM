import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
// import * as Cookies from "js-cookie";
import Cookies from "universal-cookie";
// import { UserRole } from "../enums/roles";
import { isValidToken } from "../utils/tokens";

interface User {
  address: string;
  country: string;
  email: string;
  firstname: string;
  middlename: string;
  lastname: string;
  phone: string;
  profile: string;
  role: string;
}

interface AuthContextType {
  token: string | null;
  user: User | null;
  setToken: (token: string) => void;
  setUser: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const cookies = new Cookies();
  const [token, setToken] = useState<string | null>(
    cookies.get("remit_token") || null
  );
  const [user, setUser] = useState<User | null>(() => {
    const cookieData = cookies.get("remit_user");
    console.log("Initial userData from cookie:", cookieData);

    if (!cookieData) {
      console.log("No userData found in cookies");
      return null;
    }

    try {
      const userData =
        typeof cookieData === "string" ? JSON.parse(cookieData) : cookieData;
      console.log("Parsed userData:", userData);

      if (!userData || !userData.role) {
        console.error("Invalid user data structure:", userData);
        return null;
      }

      const userWithRole: User = {
        address: userData.address,
        country: userData.country,
        email: userData.email,
        firstname: userData.firstname,
        middlename: userData.middlename,
        lastname: userData.lastname,
        phone: userData.phone,
        profile: userData.profile,
        role: userData.role,
      };

      console.log("Initialized user with role:", userWithRole);
      return userWithRole;
    } catch (error) {
      console.error("Error parsing user data:", error);
      return null;
    }
  });

  useEffect(() => {
    // Update token and user data from cookies on mount
    const tokenFromCookie = cookies.get("remit_token");
    const userDataFromCookie = cookies.get("remit_user");

    console.log("Effect - tokenFromCookie:", tokenFromCookie);
    console.log("Effect - userDataFromCookie:", userDataFromCookie);

    if (tokenFromCookie) {
      setToken(tokenFromCookie);
    }

    if (userDataFromCookie) {
      try {
        const parsedUserData =
          typeof userDataFromCookie === "string"
            ? JSON.parse(userDataFromCookie)
            : userDataFromCookie;

        console.log("Effect - parsedUserData:", parsedUserData);

        if (parsedUserData && parsedUserData.role) {
          const userWithRole: User = {
            address: parsedUserData.address,
            country: parsedUserData.country,
            email: parsedUserData.email,
            firstname: parsedUserData.firstname,
            middlename: parsedUserData.middlename,
            lastname: parsedUserData.lastname,
            phone: parsedUserData.phone,
            profile: parsedUserData.profile,
            role: parsedUserData.role,
          };
          console.log("Effect - setting user with role:", userWithRole);
          setUser(userWithRole);
        } else {
          console.error(
            "Effect - Invalid user data structure:",
            parsedUserData
          );
        }
      } catch (error: unknown) {
        console.error("Error parsing user data from cookie:", error);
      }
    }
    // Check token validity on mount
    if (!isValidToken(tokenFromCookie)) {
      logout();
    }
  }, []);

  // Check token validity whenever token changes
  useEffect(() => {
    if (token && !isValidToken(token)) {
      logout();
    }
  }, [token]);

  const logout = () => {
    console.log("Logging out - clearing user data and tokens");
    setToken(null);
    setUser(null);
    cookies.remove("remit_token");
    cookies.remove("remit_user");
    cookies.remove("remit_refresh_token");
  };

  console.log("Current AuthContext state:", { token, user });

  return (
    <AuthContext.Provider value={{ token, user, setToken, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
