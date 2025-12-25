"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import {
  User,
  SignUpFormData,
  ProfileUpdateData,
  ApiResponse,
  AuthContextType,
} from "@/types";
import {
  mockSignup,
  mockLogin,
  mockUpdateProfile,
  mockGetCurrentUser,
} from "@/lib/mockApi";
import { STORAGE_KEYS, removeStorageItem } from "@/lib/utils";

// Create the Auth Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

// Auth Provider Component
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await mockGetCurrentUser();
        if (response.success && response.data) {
          setUser(response.data);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Login function
  const login = useCallback(
    async (email: string, password: string): Promise<ApiResponse<User>> => {
      setIsLoading(true);
      try {
        const response = await mockLogin(email, password);
        if (response.success && response.data) {
          setUser(response.data);
        }
        return response;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Signup function
  const signup = useCallback(
    async (data: SignUpFormData): Promise<ApiResponse<User>> => {
      setIsLoading(true);
      try {
        const response = await mockSignup(data);
        if (response.success && response.data) {
          setUser(response.data);
        }
        return response;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Logout function
  const logout = useCallback(() => {
    setUser(null);
    removeStorageItem(STORAGE_KEYS.USER);
  }, []);

  // Update profile function
  const updateProfile = useCallback(
    async (data: ProfileUpdateData): Promise<ApiResponse<User>> => {
      try {
        const response = await mockUpdateProfile(data);
        if (response.success && response.data) {
          setUser(response.data);
        }
        return response;
      } catch (error) {
        return {
          success: false,
          error: "Failed to update profile",
        };
      }
    },
    []
  );

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
