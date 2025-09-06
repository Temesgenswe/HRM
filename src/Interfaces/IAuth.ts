
export interface UserType {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  phone: string;
  role: string;
  is_superuser: boolean;
  branch: string | null;
  status: string;
  password_reset_required: boolean;
}

export interface ITokens {
  data: {
    access: string;
    refresh: string;
    email: string;
    username: string;
  };
  error?: {
    error: string;
  };
}
export interface ISignIn {
  username: string;
  password: string;
}

export interface ISignUp {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  phone: string;
  role?: string | null | undefined;
  branch?: number | null | undefined;
  password: string;
}

export interface INewPassword {
  password: string;
  confirm_password: string;
}

export interface IForgotPassword {
  email: string;
}

export interface IResetPassword {
  new_password: string;
  confirm_password: string;
}

export interface IVerifyEmail {
  email: string;
  code: string;
}

export interface IChangePassword {
  old_password: string;
  new_password: string;
  confirm_password: string;
}
