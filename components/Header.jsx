'use client'

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
// 1. Import your Auth Store
import { useAuthStore } from "@/store/useAuthStore"; 

function Header() {
    const [opacity, setOpacity] = useState(1);
    
    // 2. Extract user and auth status from Zustand
    const { user, isAuthenticated } = useAuthStore();

    useEffect(() => {
        const handleScroll = () => {
            const scrolled = window.scrollY;
            const newOpacity = Math.max(0, 1 - scrolled / 150)
            setOpacity(newOpacity)
        }
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [])

    return (
        <header 
            style={{ opacity: opacity, pointerEvents: opacity === 0 ? 'none' : 'auto' }} 
            className="px-10 py-5 flex justify-between items-center fixed top-0 left-0 h-[80px] w-screen z-50 bg-white/80 backdrop-blur-md"
        >
            <div className="">
                <Link href="/">
                    <Image
                        src="/logo.png"
                        alt="Logo"
                        width={150}
                        height={110}
                    />
                </Link>
            </div>

          {isAuthenticated ? (
             <p className="">Welcome to your Urbanrupee Dashboard</p>
          ) :
          (
              <nav className="flex justify-between items-center gap-8 font-medium">
                <Link href="/about" className="hover:text-primary transition-colors cursor-pointer">About Us</Link>
                <Link href="/services" className="hover:text-primary transition-colors cursor-pointer">Services</Link>
                <Link href="/products" className="hover:text-primary transition-colors cursor-pointer">Products</Link>
                <Link href="/resources" className="hover:text-primary transition-colors cursor-pointer">Resources</Link>
                <Link href="/contact" className="hover:text-primary transition-colors cursor-pointer">Contact</Link>
            </nav>
          )
          }

            <div className="flex items-center gap-4">
                {/* 3. Conditional Rendering Logic */}
                {isAuthenticated ? (
                    <Link href="/dashboard" className="flex items-center gap-3 group">
                        <div className="text-right hidden sm:block">
                            <p className="text-xs text-gray-500 italic">Welcome back,</p>
                            <p className="text-sm font-bold text-body">{user?.name || "User"}</p>
                        </div>
                        {/* Profile "Avatar" Circle */}
                        <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center font-bold border-2 border-accent group-hover:scale-105 transition-transform">
                            {user?.name?.charAt(0) || "U"}
                        </div>
                    </Link>
                ) : (
                    <Link href="/signup">
                        <button className="px-4 py-2 rounded-xl border border-primary bg-accent text-body font-body hover:bg-accent/80 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 active:scale-95 uppercase text-xs font-bold tracking-wider">
                            Get Started
                        </button>
                    </Link>
                )}
            </div>
        </header>
    );
}

export default Header;