"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import ProfileSection from "@/components/ProfileSection";
import FileUploadForm from "@/components/FileUploadForm";
import FileGrid from "@/components/FileGrid";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Don't render if not authenticated (will redirect)
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Section - Profile and File Upload */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left - Profile Section */}
          <div className="lg:col-span-1">
            <ProfileSection />
          </div>

          {/* Right - File Upload Form */}
          <div className="lg:col-span-2">
            <FileUploadForm />
          </div>
        </div>

        {/* Bottom Section - File Grid */}
        <FileGrid />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-500">
            Medical Dashboard - Securely manage your health records
          </p>
        </div>
      </footer>
    </div>
  );
}
