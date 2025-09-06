import Cookies from "universal-cookie";
import { API } from "../constants/api";
import HTTP from "../api/config";

export function jwtDecode(token: string): Record<string, unknown> | null {
  try {
    if (!token) return null;

    const parts = token.split(".");
    if (parts.length < 2) {
      throw new Error("Invalid token!");
    }

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = JSON.parse(atob(base64));

    return decoded;
  } catch (error) {
    console.error("Error decoding token:", error);
    throw error;
  }
}

export function isValidToken(accessToken: string | undefined): boolean {
  if (!accessToken) {
    return false;
  }

  try {
    const decoded = jwtDecode(accessToken);

    if (!decoded || typeof decoded !== "object" || !("exp" in decoded)) {
      return false;
    }

    const exp = (decoded as { exp: unknown }).exp;
    if (typeof exp !== "number") {
      return false;
    }

    const currentTime = Date.now() / 1000;
    return exp > currentTime;
  } catch (error) {
    console.error("Error during token validation:", error);
    return false;
  }
}

export function tokenExpired(exp: number) {
  const cookies = new Cookies();
  const currentTime = Date.now();
  const timeLeft = exp * 1000 - currentTime;

  setTimeout(() => {
    try {
      alert("Token expired!");
      cookies.remove("remit_token");
      cookies.remove("remit_refresh_token");
      cookies.remove("remit_user");
      window.location.href = "/auth";
    } catch (error) {
      console.error("Error during token expiration:", error);
      throw error;
    }
  }, timeLeft);
}

export async function setSession(accessToken: string | null) {
  const cookies = new Cookies();
  try {
    if (accessToken) {
      cookies.set("remit_token", accessToken, { secure: true });
      HTTP.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
      const decodedToken = jwtDecode(accessToken);
      if (
        decodedToken &&
        typeof decodedToken === "object" &&
        "exp" in decodedToken
      ) {
        const exp = (decodedToken as { exp: unknown }).exp;
        if (typeof exp === "number") {
          tokenExpired(exp);
        } else {
          throw new Error("Invalid access token!");
        }
      } else {
        throw new Error("Invalid access token!");
      }
    } else {
      cookies.remove("remit_token");
      cookies.remove("remit_refresh_token");
      cookies.remove("remit_user");
      delete HTTP.defaults.headers.common.Authorization;
    }
  } catch (error) {
    console.error("Error during set session:", error);
    throw error;
  }
}

export const getAuthUser = (): Record<string, unknown> | null => {
  const cookies = new Cookies();
  try {
    const data = cookies.get("remit_user");
    return data || null;
  } catch (error) {
    console.error("Failed to parse user cookie", error);
    return null;
  }
};

export const getAccessToken = (): string | undefined => {
  const cookies = new Cookies();
  const token = cookies.get("remit_token");

  return token;
};

// export const getRefreshToken = (): string | undefined =>
//   Cookies.get("refreshToken");
export const getUserToken = (): string | undefined => {
  const cookies = new Cookies();

  return cookies.get("remit_user");
};
export const saveTokens = (
  token: string,
  refresh: string,
  user?: string | undefined | null,
  username?: string | undefined | null
): void => {
  const cookies = new Cookies();
  cookies.set("remit_token", token, {
    secure: true,
  });
  if (user) {
    cookies.set("remit_user", user, {
      secure: true,
    });
  }
  cookies.set("remit_refresh_token", refresh, {
    secure: true,
  });

  if (username) {
    cookies.set("username", username, {
      secure: true,
    });
  }
};

export const saveUserTokens = (user: string): void => {
  const cookies = new Cookies();
  cookies.set("remit_user", user, {
    secure: true,
  });
  // Cookies.set("refreshToken", refreshToken, {
  //   secure: true,
  //   sameSite: "Strict",
  // });
};
export const clearTokens = (): void => {
  const cookies = new Cookies();
  cookies.remove("remit_token");
  cookies.remove("remit_refresh_token");
  cookies.remove("remit_user");
};

export const refreshTokens = async (): Promise<void> => {
  const cookies = new Cookies();
  const refreshToken = cookies.get("remit_refresh_token");
  if (!refreshToken) {
    clearTokens();
    window.location.href = "/auth";
    throw new Error("No refresh token available");
  }

  try {
    const response = await HTTP.post(
      `${API.REFRESH}?refresh_token=${refreshToken}`
    );
    console.log("Response", response);
    console.log("Access token", response.data.access_token);

    if (response?.data?.status_code === 401) {
      clearTokens();
      window.location.href = "/auth";
    } else if (response?.data?.status_code === 200) {
      saveTokens(
        response?.data?.data?.access_token,
        response?.data?.data?.refresh_token
      );
    } else {
      clearTokens();
      window.location.href = "/auth";
    }
  } catch (error) {
    console.error("Failed to refresh tokens", error);
    clearTokens();
    throw error;
  }
};

export const getActiveMenu = (): string => {
  const cookies = new Cookies();
  return cookies.get("activeMenu") || "";
};

export const saveUserInfo = (user: string): void => {
  const cookies = new Cookies();
  cookies.set("remit_user", user, {
    secure: true,
  });
};
