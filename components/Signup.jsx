import Image from "next/image";
import Link from "next/link";
import React from "react";
import CustomInput from "./ui/CustomInput";

function Signup() {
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
        <div className="flex flex-col gap-4">
          <CustomInput placeholder="Company Name" />
          <CustomInput placeholder="Email Id" type="email" />
          <CustomInput placeholder="Mobile Number" type="digit"/>
          <CustomInput placeholder="GST or PAN" />
          <CustomInput placeholder="Create Password" type="password" />
          <CustomInput placeholder="Confirm Password" type="password" />
        </div>

        <p className="text-[11px] text-gray-500 leading-relaxed px-2 font-body">
          Password must be at least 12 characters long with 1 uppercase, 1
          lowercase, 1 number, and 1 special character
        </p>

        <button className="w-full border-2 border-accent/50 py-3 rounded-full text-gray-500 font-bold hover:bg-accent/10 hover:text-primary transition-all uppercase tracking-widest mt-2 cursor-pointer">
          Sign Up
        </button>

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