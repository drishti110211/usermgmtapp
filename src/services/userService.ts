import type { User, CreateUserPayload, UpdateUserPayload } from '../types/user';

const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Custom Error class for API failures
 */
export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/**
 * Reusable User API Service for interacting with JSONPlaceholder API
 */
export const getUsers = async (): Promise<User[]> => {
  try {
    const response = await fetch(BASE_URL);
    if (!response.ok) {
      throw new ApiError(`Failed to fetch users (Status: ${response.status} ${response.statusText})`, response.status);
    }
    const data: User[] = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(`Network error while fetching users: ${(error as Error).message}`);
  }
};

export const getUserById = async (id: number): Promise<User> => {
  try {
    const response = await fetch(`${BASE_URL}/${id}`);
    if (!response.ok) {
      throw new ApiError(`Failed to fetch user with ID ${id} (Status: ${response.status} ${response.statusText})`, response.status);
    }
    const data: User = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(`Network error while fetching user ${id}: ${(error as Error).message}`);
  }
};

export const createUser = async (userData: CreateUserPayload): Promise<User> => {
  try {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new ApiError(`Failed to create user (Status: ${response.status} ${response.statusText})`, response.status);
    }

    const data: User = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(`Network error while creating user: ${(error as Error).message}`);
  }
};

export const updateUser = async (id: number, userData: UpdateUserPayload): Promise<User> => {
  try {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new ApiError(`Failed to update user with ID ${id} (Status: ${response.status} ${response.statusText})`, response.status);
    }

    const data: User = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(`Network error while updating user ${id}: ${(error as Error).message}`);
  }
};

export const deleteUser = async (id: number): Promise<boolean> => {
  try {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new ApiError(`Failed to delete user with ID ${id} (Status: ${response.status} ${response.statusText})`, response.status);
    }

    return true;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(`Network error while deleting user ${id}: ${(error as Error).message}`);
  }
};

export const userService = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};

export default userService;
