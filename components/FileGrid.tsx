"use client";

import React from "react";
import FileCard from "./FileCard";
import { Card, CardTitle } from "@/components/ui";
import { useFiles } from "@/context/FilesContext";
import { useToast } from "@/components/ui/ToastContainer";

const FileGrid: React.FC = () => {
  const { files, removeFile } = useFiles();
  const { showToast } = useToast();

  // Handle file deletion
  const handleDelete = async (id: string) => {
    await removeFile(id);
    showToast("success", "File deleted successfully");
  };

  return (
    <Card className="mt-6">
      <div className="flex items-center justify-between mb-6">
        <CardTitle>Uploaded Files</CardTitle>
        {files.length > 0 && (
          <span className="text-sm text-gray-500">
            {files.length} file{files.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {files.length === 0 ? (
        // Empty State
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">
            No files uploaded yet
          </h3>
          <p className="text-gray-500 max-w-sm mx-auto">
            Upload your medical records using the form above to get started.
            Supported formats: PDF, JPG, JPEG, PNG.
          </p>
        </div>
      ) : (
        // File Grid
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {files.map((file) => (
            <FileCard key={file.id} file={file} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </Card>
  );
};

export default FileGrid;
