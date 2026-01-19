'use client';
import { useAuthStore } from '@/store/useAuthStore'; 
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/apiClient';

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import CustomInput from "./ui/CustomInput";
import Button from './ui/Button';

function Signin() {
  const [formData, setFormData] = useState({
    emailId:'',
    password:'',
  });

  const handleInputChange = (e, fieldName) => {
    setFormData({
      ...formData, fieldName : e.target.value
    })
  }

  const signIn = useAuthStore((state) => state.login)
  const router = useRouter();
  

  const handleSignIn = () => {
    try {

      const mockUser = {
        name: formData.companyName || "New User",
        email: formData.emailId,
      };

      signIn(mockUser)
      router.push("/dashboard");

      
    } catch (error) {
      console.log("SignIN err", error)
    }
  }


  return (
    <div className="bg-white w-full max-w-[500px] rounded-[40px] border-2 border-accent/30 p-10 flex flex-col gap-5 shadow-sm">
      
      {/* Header Section */}
      <div className="flex justify-between items-start">
        <div className="font-heading leading-tight">
          <h1 className="text-3xl font-bold text-body">
            Welcome Back to <br />
            <span className="text-primary font-extrabold text-4xl">Urban</span>
            <span className="text-body font-extrabold text-4xl">rupee</span>
          </h1>
        </div>

        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Image 
              src="/logo.png" 
              alt="Urbanrupee Logo" 
              width={100} 
              height={35} 
              priority
            />
          </Link>
        </div>
      </div>

      {/* Horizontal Divider */}
      <hr className="border-accent/40 -mx-10" />

      <div className="flex flex-col gap-6">
        

        {/* Input Fields */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <CustomInput onChange={ () => handleInputChange(e, "emailId")} placeholder="Enter your email or phone" />
          </div>

          <div className="flex flex-col gap-1">
            
            <CustomInput onChange={ () => handleInputChange(e, "password")} placeholder="Enter your password" type="password" />
            <div className="flex justify-between px-4">
              <Link href="/forgot-password text-[11px] text-primary hover:underline font-semibold">
                Forgot Password?
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 px-4">
          <input type="checkbox" id="remember" className="accent-primary w-4 h-4" />
          <label htmlFor="remember" className="text-sm text-gray-600 font-body">Remember me on this device</label>
        </div>

        <Button name = "Sign In" handleClick={handleSignIn} />

        <p className="text-center text-sm text-gray-600 font-body">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-primary font-semibold underline">
            Create Account
          </Link>
        </p>
      </div>

      <hr className="border-accent/40 -mx-10 mt-2" />

      {/* Help Link */}
      <p className="text-center text-[11px] text-gray-500 font-body">
        Need help accessing your account? <Link href="/support" className="text-primary underline">Contact Support</Link>
      </p>
    </div>
  );
}



export default Signin;