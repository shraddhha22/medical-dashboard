"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
} from "react";
import { UploadedFile, FilesContextType } from "@/types";
import { mockDeleteFile } from "@/lib/mockApi";

// Create the Files Context
const FilesContext = createContext<FilesContextType | undefined>(undefined);

// Custom hook to use files context
export const useFiles = () => {
  const context = useContext(FilesContext);
  if (!context) {
    throw new Error("useFiles must be used within a FilesProvider");
  }
  return context;
};

interface FilesProviderProps {
  children: React.ReactNode;
}

// Files Provider Component
export const FilesProvider: React.FC<FilesProviderProps> = ({ children }) => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Add a new file
  const addFile = useCallback((file: UploadedFile) => {
    setFiles((prev) => [file, ...prev]);
  }, []);

  // Remove a file
  const removeFile = useCallback(async (id: string) => {
    setIsLoading(true);
    try {
      // Call mock API to delete
      await mockDeleteFile(id);

      // Find the file to revoke its preview URL
      setFiles((prev) => {
        const fileToRemove = prev.find((f) => f.id === id);
        if (fileToRemove && fileToRemove.previewUrl) {
          URL.revokeObjectURL(fileToRemove.previewUrl);
        }
        return prev.filter((f) => f.id !== id);
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value: FilesContextType = {
    files,
    isLoading,
    addFile,
    removeFile,
  };

  return (
    <FilesContext.Provider value={value}>{children}</FilesContext.Provider>
  );
};

export default FilesContext;
