"use client";

import React, { useState } from "react";
import {
  Button,
  Input,
  Select,
  FileInput,
  Card,
  CardTitle,
} from "@/components/ui";
import { useFiles } from "@/context/FilesContext";
import { useToast } from "@/components/ui/ToastContainer";
import { MedicalFileType, UploadedFile } from "@/types";
import { generateId, createFilePreview } from "@/lib/utils";
import { mockUploadFile } from "@/lib/mockApi";

// File type options for dropdown
const FILE_TYPE_OPTIONS = [
  { value: "Lab Report", label: "Lab Report" },
  { value: "Prescription", label: "Prescription" },
  { value: "X-Ray", label: "X-Ray" },
  { value: "Blood Report", label: "Blood Report" },
  { value: "MRI Scan", label: "MRI Scan" },
  { value: "CT Scan", label: "CT Scan" },
];

interface FormErrors {
  fileType?: string;
  fileName?: string;
  file?: string;
}

const FileUploadForm: React.FC = () => {
  const { addFile } = useFiles();
  const { showToast } = useToast();

  // Form state
  const [fileType, setFileType] = useState<string>("");
  const [fileName, setFileName] = useState("");
  const [file, setFile] = useState<File | null>(null);

  // Loading and error states
  const [isUploading, setIsUploading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!fileType) {
      newErrors.fileType = "Please select a file type";
    }

    if (!fileName.trim()) {
      newErrors.fileName = "Please enter a file name";
    } else if (fileName.trim().length < 3) {
      newErrors.fileName = "File name must be at least 3 characters";
    }

    if (!file) {
      newErrors.file = "Please select a file to upload";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm() || !file) return;

    setIsUploading(true);

    try {
      // Call mock API
      const response = await mockUploadFile();

      if (response.success) {
        // Create uploaded file object
        const uploadedFile: UploadedFile = {
          id: generateId(),
          fileName: fileName.trim(),
          fileType: fileType as MedicalFileType,
          file: file,
          previewUrl: createFilePreview(file),
          uploadedAt: new Date().toISOString(),
        };

        // Add to files context
        addFile(uploadedFile);

        // Reset form
        setFileType("");
        setFileName("");
        setFile(null);

        showToast("success", "File uploaded successfully!");
      } else {
        showToast("error", "Failed to upload file. Please try again.");
      }
    } catch (error) {
      showToast("error", "An error occurred while uploading.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Card className="h-full">
      <CardTitle className="mb-6">Upload Medical Record</CardTitle>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* File Type Dropdown */}
        <Select
          label="File Type"
          options={FILE_TYPE_OPTIONS}
          value={fileType}
          onChange={(e) => {
            setFileType(e.target.value);
            if (errors.fileType)
              setErrors((prev) => ({ ...prev, fileType: undefined }));
          }}
          placeholder="Select file type"
          error={errors.fileType}
        />

        {/* File Name Input */}
        <Input
          label="File Name"
          type="text"
          placeholder="Enter file name"
          value={fileName}
          onChange={(e) => {
            setFileName(e.target.value);
            if (errors.fileName)
              setErrors((prev) => ({ ...prev, fileName: undefined }));
          }}
          error={errors.fileName}
        />

        {/* File Upload */}
        <FileInput
          label="Select File"
          accept=".pdf,.jpg,.jpeg,.png"
          value={file}
          onChange={(f) => {
            setFile(f);
            if (errors.file) setErrors((prev) => ({ ...prev, file: undefined }));
          }}
          error={errors.file}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full"
          isLoading={isUploading}
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
            />
          </svg>
          Upload File
        </Button>
      </form>
    </Card>
  );
};

export default FileUploadForm;
