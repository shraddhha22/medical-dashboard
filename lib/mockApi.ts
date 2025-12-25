// Mock API functions to simulate backend calls
import {
  User,
  SignUpFormData,
  ProfileUpdateData,
  ApiResponse,
} from "@/types";
import {
  delay,
  generateId,
  STORAGE_KEYS,
  getStorageItem,
  setStorageItem,
} from "./utils";

// Simulated API delay (1-2 seconds)
const API_DELAY = 1500;

/**
 * Mock signup API call
 * Creates a new user and stores in localStorage
 */
export const mockSignup = async (
  data: SignUpFormData
): Promise<ApiResponse<User>> => {
  await delay(API_DELAY);

  // Simulate validation error for existing email
  const existingUser = getStorageItem<User>(STORAGE_KEYS.USER);
  if (existingUser && existingUser.email === data.email) {
    return {
      success: false,
      error: "An account with this email already exists",
    };
  }

  // Create new user
  const newUser: User = {
    id: generateId(),
    fullName: data.fullName,
    email: data.email,
    gender: data.gender,
    phoneNumber: data.phoneNumber,
    profilePicture: undefined,
    createdAt: new Date().toISOString(),
  };

  // Store user in localStorage (simulating database)
  setStorageItem(STORAGE_KEYS.USER, newUser);

  return {
    success: true,
    data: newUser,
  };
};

/**
 * Mock login API call
 * Validates user credentials from localStorage
 */
export const mockLogin = async (
  email: string,
  password: string
): Promise<ApiResponse<User>> => {
  await delay(API_DELAY);

  // Get stored user
  const storedUser = getStorageItem<User>(STORAGE_KEYS.USER);

  // For demo purposes, we'll just check if email matches
  // In a real app, you'd verify the password hash
  if (!storedUser || storedUser.email !== email) {
    return {
      success: false,
      error: "Invalid email or password",
    };
  }

  // Password validation would happen here in a real app
  // For demo, we accept any password for existing users
  if (password.length < 6) {
    return {
      success: false,
      error: "Invalid email or password",
    };
  }

  return {
    success: true,
    data: storedUser,
  };
};

/**
 * Mock profile update API call
 * Updates user profile in localStorage
 */
export const mockUpdateProfile = async (
  data: ProfileUpdateData
): Promise<ApiResponse<User>> => {
  await delay(API_DELAY);

  // Get current user
  const currentUser = getStorageItem<User>(STORAGE_KEYS.USER);

  if (!currentUser) {
    return {
      success: false,
      error: "User not found. Please login again.",
    };
  }

  // Update user data
  const updatedUser: User = {
    ...currentUser,
    ...data,
  };

  // Save updated user
  setStorageItem(STORAGE_KEYS.USER, updatedUser);

  return {
    success: true,
    data: updatedUser,
  };
};

/**
 * Mock file upload API call
 * Simulates file upload to server
 */
export const mockUploadFile = async (): Promise<ApiResponse<{ id: string }>> => {
  await delay(API_DELAY);

  // Simulate successful upload
  return {
    success: true,
    data: { id: generateId() },
  };
};

/**
 * Mock file delete API call
 * Simulates file deletion from server
 */
export const mockDeleteFile = async (
  fileId: string
): Promise<ApiResponse<void>> => {
  await delay(800);

  // Simulate successful deletion
  console.log(`File ${fileId} deleted from server`);

  return {
    success: true,
  };
};

/**
 * Mock get current user API call
 * Retrieves current user from localStorage
 */
export const mockGetCurrentUser = async (): Promise<ApiResponse<User>> => {
  await delay(500);

  const user = getStorageItem<User>(STORAGE_KEYS.USER);

  if (!user) {
    return {
      success: false,
      error: "No user session found",
    };
  }

  return {
    success: true,
    data: user,
  };
};
