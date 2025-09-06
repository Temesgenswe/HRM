import HTTP from "./config";
import { API } from "../constants/api";
import { _handleFailedResponse } from "../utils/api-response";

import type {
  IForgotPassword,
  IResetPassword,
  ISignIn,
  ISignUp,
  IVerifyEmail,
  IChangePassword,
} from "../Interfaces/IAuth";

export const signIn = (data: ISignIn) => {

  // Create form data
  const formData = new URLSearchParams();
  formData.append("username", data.username);
  formData.append("password", data.password);

  return HTTP.post(`${API.AUTH}`, formData.toString(), {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  })
    .then((response) => {
      return response;
    })
    .catch((error) => {
      // Let the config.ts interceptor handle all errors
      throw error;
    });
};

export const signUp = (data: Omit<ISignUp, "id">) => {
  return HTTP.post(`${API.USER}`, data)
    .then(({ data }) => data)
    .catch((error) => {
      console.log("user registration error:", error);
      throw error; // Let the interceptor handle it
    });
};

export const changePassword = (data: IChangePassword) => {
  return HTTP.put(`${API.BASE}users/change_my_password/`, data)
    .then((response) => {
      console.log("change password response", response);
      return response;
    })
    .catch((error) => {
      console.log("change password error:", error);
      throw error; // Let the interceptor handle it
    });
};

export const resetDefaultPassword = (data: IChangePassword) => {
  return HTTP.put(`${API.AUTH}`, data)
    .then((response) => {
      console.log("First time password response", response);
      return response;
    })
    .catch((response) => {
      console.log("error response -------++---", response);
      return response;
    });
};

export const forgotPassword = (data: IForgotPassword) => {
  return HTTP.post(`${API.AUTH}`, data)
    .then(({ data }) => data)
    .catch(({ response }) => _handleFailedResponse(response.data));
};

export const resendTokenEmail = (resendToken: string) => {
  return HTTP.get(`${API.AUTH}/resend?resend_token=${resendToken}&type=RESET`)
    .then(({ data }) => data)
    .catch(({ response }) => _handleFailedResponse(response.data));
};

export const resetPassword = (
  data: IResetPassword,
  sentToken: string,
  username: string
) => {
  return HTTP.post(`${API.AUTH}`, {
    new_password: data.new_password,
    confirm_new_password: data.confirm_password,
    token: sentToken,
    uidb64: username,
  })
    .then(({ data }) => data)
    .catch(({ response }) => _handleFailedResponse(response.data));
};

export const adminresetPassword = (data: IResetPassword, id: number) => {
  return HTTP.put(`${API.BASE}/user/${id}/reset_password/`, {
    new_password: data.new_password,
    confirm_password: data.confirm_password,
  })
    .then(({ data }) => data)
    .catch(({ response }) => _handleFailedResponse(response.data));
};

export const verifyPassword = (data: IVerifyEmail) => {
  return HTTP.post(`${API.AUTH}/verify-email`, data)
    .then(({ data }) => data)
    .catch(({ response }) => _handleFailedResponse(response.data));
};

export const passwordRecovery = (email: string) => {
  return HTTP.post(`${API.AUTH}/forget-password`, { email })
    .then(({ data }) => data)
    .catch(({ response }) => _handleFailedResponse(response.data));
};

export const deactivateUser = async (id: number) => {
  try {
    const response = await HTTP.put(`${API.USER}${id}/change_status/`, {
      status: "DEACTIVATE",
    });

    return response.data;
  } catch (error) {
    throw _handleFailedResponse(error);
  }
};

export const getUserById = (id: number) => {
  return HTTP.get(`${API.USER}${id}/`)
    .then(({ data }) => data)
    .catch(({ response }) => _handleFailedResponse(response.data));
};

export const editUser = (
  data: Omit<ISignUp, "password" | "id">,
  id: number
) => {
  return HTTP.put(`${API.USER}${id}/`, data)
    .then(({ data }) => data)
    .catch(({ response }) => _handleFailedResponse(response.data));
};
