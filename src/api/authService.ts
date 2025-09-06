import { AxiosError } from 'axios';
import apiClient from './axiosConfig';

export interface AuthResponse {
  status: number;
  statusCode: number;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    tokenType: string;
    expiresIn: number;
    username: string;
    fullName: string;
    roles: string[];
  };
  timestamp: number;
}

export interface ErrorResponse {
  status: number;
  statusCode: number;
  message: string;
  timestamp: number;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export class AuthError extends Error {
  statusCode: number;
  
  constructor(message: string, statusCode: number) {
    super(message);
    this.name = 'AuthError';
    this.statusCode = statusCode;
  }
}

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  try {
    // Client-side validation
    if (credentials.password.length < 8) {
      throw new AuthError('Password must be at least 8 characters long', 400);
    }

    const response = await apiClient.post<AuthResponse>('/api/v1/auth/login', credentials);
    
    if (response.data.status !== 1) {
      throw new AuthError(
        response.data.message || 'Login failed',
        response.data.statusCode || 400
      );
    }
    
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      const axiosError = error as AxiosError<ErrorResponse>;
      if (axiosError.response) {
        // Handle validation errors from server
        if (axiosError.response.status === 400 && 
            axiosError.response.data?.message?.includes('Validation failed')) {
          throw new AuthError(
            'Invalid input. Please check your credentials.',
            axiosError.response.status
          );
        }
        
        // Handle other server errors
        throw new AuthError(
          axiosError.response.data?.message || 'Login failed',
          axiosError.response.status
        );
      } else if (axiosError.request) {
        // The request was made but no response was received
        throw new AuthError('Network error. Please check your connection.', 0);
      }
    }
    
    // Re-throw if it's already an AuthError
    if (error instanceof AuthError) {
      throw error;
    }
    
    // Other errors
    throw new AuthError(
      error instanceof Error ? error.message : 'An unknown error occurred',
      0
    );
  }
};

export const refreshToken = async (refreshToken: string): Promise<{ accessToken: string; expiresIn: number }> => {
  try {
    const response = await apiClient.post<{ accessToken: string; expiresIn: number }>(
      '/api/v1/auth/refresh-token',
      { refreshToken }
    );
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      const axiosError = error as AxiosError<ErrorResponse>;
      throw new AuthError(
        axiosError.response?.data?.message || 'Token refresh failed',
        axiosError.response?.status || 0
      );
    }
    throw new AuthError('Failed to refresh token', 0);
  }
};

export const logout = async (): Promise<void> => {
  try {
    // If you have a logout endpoint, you can call it here
    // await apiClient.post('/api/v1/auth/logout');
  } catch (error) {
    console.error('Logout error:', error);
    // Don't throw error during logout as it might be called in cleanup
  } finally {
    // Clear local storage
    localStorage.removeItem('gbe_user');
    localStorage.removeItem('gbe_token');
    
    // Clear authorization header
    delete apiClient.defaults.headers.common['Authorization'];
  }
};
