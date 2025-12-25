// User-related types
export interface User {
  id: string;
  fullName: string;
  email: string;
  gender: "male" | "female";
  phoneNumber: string;
  profilePicture?: string;
  createdAt: string;
}

// Sign-up form data
export interface SignUpFormData {
  fullName: string;
  email: string;
  gender: "male" | "female";
  phoneNumber: string;
  password: string;
}

// Login form data
export interface LoginFormData {
  email: string;
  password: string;
}

// Profile update data
export interface ProfileUpdateData {
  email?: string;
  gender?: "male" | "female";
  phoneNumber?: string;
  profilePicture?: string;
}

// Medical file types
export type MedicalFileType =
  | "Lab Report"
  | "Prescription"
  | "X-Ray"
  | "Blood Report"
  | "MRI Scan"
  | "CT Scan";

// Uploaded file interface
export interface UploadedFile {
  id: string;
  fileName: string;
  fileType: MedicalFileType;
  file: File;
  previewUrl: string;
  uploadedAt: string;
}

// File upload form data
export interface FileUploadFormData {
  fileType: MedicalFileType;
  fileName: string;
  file: File | null;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Toast notification types
export type ToastType = "success" | "error" | "info";

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

// Auth context types
export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<ApiResponse<User>>;
  signup: (data: SignUpFormData) => Promise<ApiResponse<User>>;
  logout: () => void;
  updateProfile: (data: ProfileUpdateData) => Promise<ApiResponse<User>>;
}

// Files context types
export interface FilesContextType {
  files: UploadedFile[];
  isLoading: boolean;
  addFile: (file: UploadedFile) => void;
  removeFile: (id: string) => void;
}
