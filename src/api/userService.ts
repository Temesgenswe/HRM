import axios from './axiosConfig';

export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string | null;
  isActive: boolean;
  role: string;
}

export interface UserResponse {
  data: User[];
  number: number;
  size: number;
  totalPages: number;
  totalElements: number;
  last: boolean;
}

export interface CreateUserRequest {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  password: string;
  role: string;
}

export const userService = {
  getUsers: async (): Promise<UserResponse> => {
    console.log("axios:", axios)
    const response = await axios.get('/api/v1/auth/users');
    console.log("users:", response.data);
    return response.data;
  },

  registerUser: async (userData: CreateUserRequest): Promise<User> => {
    const response = await axios.post('/api/v1/auth/register', userData);
    return response.data;
  },

  createUser: async (userData: CreateUserRequest): Promise<User> => {
    const response = await axios.post('/api/v1/auth/users', userData);
    return response.data;
  }
};
