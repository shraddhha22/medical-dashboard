"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button, Input, RadioGroup, Card, CardTitle } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/ToastContainer";
import { isValidEmail, isValidPhone } from "@/lib/utils";

interface FormErrors {
  email?: string;
  phoneNumber?: string;
}

const ProfileSection: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form state
  const [email, setEmail] = useState(user?.email || "");
  const [gender, setGender] = useState<"male" | "female">(user?.gender || "male");
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || "");
  const [profilePicture, setProfilePicture] = useState<string | undefined>(
    user?.profilePicture
  );

  // Loading and error states
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  // Update form when user data changes
  useEffect(() => {
    if (user) {
      setEmail(user.email);
      setGender(user.gender);
      setPhoneNumber(user.phoneNumber);
      setProfilePicture(user.profilePicture);
    }
  }, [user]);

  // Handle profile picture change
  const handlePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        showToast("error", "Please select an image file");
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        showToast("error", "Image size should be less than 5MB");
        return;
      }
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicture(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!isValidPhone(phoneNumber)) {
      newErrors.phoneNumber = "Please enter a valid 10-digit phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle save
  const handleSave = async () => {
    if (!validateForm()) return;

    setIsSaving(true);
    try {
      const response = await updateProfile({
        email,
        gender,
        phoneNumber,
        profilePicture,
      });

      if (response.success) {
        showToast("success", "Profile updated successfully!");
      } else {
        showToast("error", response.error || "Failed to update profile");
      }
    } catch (error) {
      showToast("error", "An error occurred while updating profile");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card className="h-full">
      <CardTitle className="mb-6">Profile Information</CardTitle>

      {/* Profile Picture */}
      <div className="flex flex-col items-center mb-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden border-4 border-white shadow-lg">
            {profilePicture ? (
              <img
                src={profilePicture}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-primary-100">
                <svg
                  className="w-12 h-12 text-primary-600"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePictureChange}
            className="hidden"
          />
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="mt-3"
          onClick={() => fileInputRef.current?.click()}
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
              d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          Change Photo
        </Button>
      </div>

      {/* User Info - Display Only */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-500">Full Name</p>
        <p className="font-medium text-gray-900">{user?.fullName}</p>
      </div>

      {/* Editable Fields */}
      <div className="space-y-4">
        {/* Email */}
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          error={errors.email}
        />

        {/* Gender */}
        <RadioGroup
          name="profile-gender"
          label="Gender"
          options={[
            { value: "male", label: "Male" },
            { value: "female", label: "Female" },
          ]}
          value={gender}
          onChange={(value) => setGender(value as "male" | "female")}
        />

        {/* Phone Number */}
        <Input
          label="Phone Number"
          type="tel"
          value={phoneNumber}
          onChange={(e) => {
            setPhoneNumber(e.target.value);
            if (errors.phoneNumber)
              setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
          }}
          error={errors.phoneNumber}
        />
      </div>

      {/* Save Button */}
      <Button
        className="w-full mt-6"
        onClick={handleSave}
        isLoading={isSaving}
      >
        Save Changes
      </Button>
    </Card>
  );
};

export default ProfileSection;
