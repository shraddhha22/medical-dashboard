"use client";

import React, { useState } from "react";
import { Button, Modal } from "@/components/ui";
import { UploadedFile } from "@/types";
import { formatDate, isPdf } from "@/lib/utils";

interface FileCardProps {
  file: UploadedFile;
  onDelete: (id: string) => void;
}

const FileCard: React.FC<FileCardProps> = ({ file, onDelete }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fileIsPdf = isPdf(file.file);

  // Handle delete
  const handleDelete = async () => {
    setIsDeleting(true);
    await onDelete(file.id);
    setIsDeleting(false);
  };

  // Handle view - open in modal for both PDF and images
  const handleView = () => {
    setIsModalOpen(true);
  };

  // Get file type color
  const getFileTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      "Lab Report": "bg-green-100 text-green-800",
      Prescription: "bg-blue-100 text-blue-800",
      "X-Ray": "bg-purple-100 text-purple-800",
      "Blood Report": "bg-red-100 text-red-800",
      "MRI Scan": "bg-yellow-100 text-yellow-800",
      "CT Scan": "bg-indigo-100 text-indigo-800",
    };
    return colors[type] || "bg-gray-100 text-gray-800";
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200 group">
        {/* File Preview */}
        <div className="h-40 bg-gray-100 relative overflow-hidden">
          {fileIsPdf ? (
            // PDF Preview
            <div className="w-full h-full flex flex-col items-center justify-center bg-red-50">
              <svg
                className="w-16 h-16 text-red-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
                <path d="M8 12h8v2H8zm0 4h5v2H8z" />
              </svg>
              <span className="text-sm text-red-600 mt-2 font-medium">PDF</span>
            </div>
          ) : (
            // Image Preview
            <img
              src={file.previewUrl}
              alt={file.fileName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          )}

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
        </div>

        {/* File Info */}
        <div className="p-4">
          {/* File Type Badge */}
          <span
            className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getFileTypeColor(
              file.fileType
            )}`}
          >
            {file.fileType}
          </span>

          {/* File Name */}
          <h3 className="mt-2 font-medium text-gray-900 truncate" title={file.fileName}>
            {file.fileName}
          </h3>

          {/* Upload Date */}
          <p className="text-sm text-gray-500 mt-1">
            {formatDate(file.uploadedAt)}
          </p>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-4">
            <Button
              variant="secondary"
              size="sm"
              className="flex-1"
              onClick={handleView}
            >
              <svg
                className="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              View
            </Button>
            <Button
              variant="danger"
              size="sm"
              className="flex-1"
              onClick={handleDelete}
              isLoading={isDeleting}
            >
              {!isDeleting && (
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              )}
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* File Preview Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={file.fileName}
        size="full"
      >
        <div className="flex items-center justify-center">
          {fileIsPdf ? (
            // PDF Viewer using iframe
            <iframe
              src={file.previewUrl}
              title={file.fileName}
              className="w-full h-[70vh] rounded-lg border border-gray-200"
            />
          ) : (
            // Image Viewer
            <img
              src={file.previewUrl}
              alt={file.fileName}
              className="max-w-full max-h-[70vh] object-contain rounded-lg"
            />
          )}
        </div>
      </Modal>
    </>
  );
};

export default FileCard;
