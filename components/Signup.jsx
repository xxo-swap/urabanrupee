"use client";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import apiClient from "@/lib/apiClient";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import CustomInput from "./ui/CustomInput";
import Button from "./ui/Button";

function Signup() {
  const [formData, setFormData] = useState({
    companyName: "",
    emailId: "",
    mobileNumber: "",
    gstPan: "",
    password: "",
    confirmPassword: "",
  });

  const handleInput = (e, fieldName) => {
    console.log(fieldName);
    setFormData({ ...formData, [fieldName]: e.target.value });
  };

  const router = useRouter();
  const signUp = useAuthStore((state) => {
    return state.login;
  });

  const handleSignUp = async () => {
    try {
      // 1. Validation (Optional but recommended)
      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      // 2. Prepare the data (Using your formData state)
      const signupPayload = {
        company: formData.companyName,
        email: formData.emailId,
        mobile: formData.mobileNumber,
        gst: formData.gstPan,
        password: formData.password,
      };

      // 3. Mock API Call (Uncomment when your backend is ready)
      // const res = await apiClient.post('/auth/signup', signupPayload);

      // 4. Create the User object for Zustand
      const mockUser = {
        name: formData.companyName || "New User",
        email: formData.emailId,
      };

      // 5. Save to Zustand (Using the 'login' function you extracted from useAuthStore)
      signUp(mockUser);

      // 6. Redirect to Dashboard
      router.push("/dashboard");
    } catch (error) {
      // FIXED: Changed 'err' to 'error' to match the catch argument
      console.error("Signup failed:", error);
    }
  };

  return (
    <div className="bg-white relative h-[40hv] w-full max-w-[550px] rounded-[40px] border-2 border-accent/30 p-10 flex flex-col gap-5 shadow-sm">
      {/* Header Section */}
      <div className="flex justify-between items-start">
        <div className="font-heading leading-tight">
          <h1 className="text-3xl font-bold text-body ">
            Welcome to <br />
            <span className="text-primary font-extrabold text-4xl">Urban</span>
            <span className="text-body font-extrabold text-4xl">rupee</span>
          </h1>
        </div>

        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            {/* 1. Removed "/public" from src 
               2. Added height prop (required)
               3. Kept it clean to match the image
            */}
            <Image
              src="/logo.png"
              alt="Urbanrupee Logo"
              width={120}
              height={40}
              priority
            />
          </Link>
        </div>
      </div>

      {/* Horizontal Divider - negative margin makes it touch the edges */}
      <hr className="border-accent/40 -mx-10" />

      <div className="flex flex-col gap-6">
        <p className="text-center text-gray-600 font-body text-sm px-4">
          Enter your Details to get started with hassle free Payment
        </p>

        {/* Input Fields */}
        <div className="flex flex-col gap-2">
          <CustomInput
            onChange={(e) => handleChange(e, "companyName")}
            placeholder="Company Name"
          />
          <CustomInput
            onChange={(e) => handleChange(e, "emailId")}
            placeholder="Email Id"
            type="email"
          />
          <CustomInput
            onChange={(e) => handleChange(e, "mobileNumber")}
            placeholder="Mobile Number"
            type="digit"
          />
          <CustomInput
            onChange={(e) => handleChange(e, "gstPan")}
            placeholder="GST or PAN"
          />
          <CustomInput
            onChange={(e) => handleChange(e, "password")}
            placeholder="Create Password"
            type="password"
          />
          <CustomInput
            onChange={(e) => handleChange(e, "confirmPassword")}
            placeholder="Confirm Password"
            type="password"
          />
        </div>

        <p className="text-[11px] text-gray-500 leading-relaxed px-2 font-body">
          Password must be at least 12 characters long with 1 uppercase, 1
          lowercase, 1 number, and 1 special character
        </p>

        <Button name = "Sign Up" handleClick = {handleSignUp} />

        <p className="text-center text-sm text-gray-600 font-body">
          Already have an account?{" "}
          <Link href="/signin" className="text-primary font-semibold underline">
            Sign In
          </Link>
        </p>
      </div>

      <hr className="border-accent/40 -mx-10 mt-2" />

      {/* Footer Legal Text */}
      <small className="text-center text-[11px] text-gray-600 px-4 leading-normal font-body">
        By signing up, you agree to our{" "}
        <Link href="/terms" className="underline hover:text-primary">
          Terms of Use
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline hover:text-primary">
          Privacy Policy
        </Link>{" "}
        and to receive calls/SMS messages from Urbanrupee.
      </small>
    </div>
  );
}

export default Signup;
