'use client'

import Image from "next/image";
import { useEffect, useState } from "react";

function Header() {
const [opacity, setOpacity] = useState();

useEffect(() => {

    const handleScroll = () => {
        const scrolled = window.scrollY;
        const newOpacity = Math.max(0, 1 - scrolled/150)
        setOpacity(newOpacity)
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
        window.removeEventListener("scroll", handleScroll);
    }

}, [])

  return (
    <header style={{opacity : opacity, pointerEvents : opacity === 0 ? 'none': 'auto'}} className="px-10 py-5 flex justify-between items-center fixed top-0 left-0 h-[80px] w-screen z-2 ">
      <div className="">
        <Image
          src="/logo.png" // note the correct prop name
          alt="Logo"
          width={100} // you must provide width and height
          height={100}
        />
      </div>
      <nav className="flex justify-between items-center gap-8">
        <p className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1 active:scale-95">About Us</p>
        <p className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1 active:scale-95" >Services</p>
        <p className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1 active:scale-95">Products</p>
        <p className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1 active:scale-95">Resources</p>
        <p className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1 active:scale-95" >Contact</p>
      </nav>

<button className="px-4 py-2 rounded-xl border border-primary bg-accent text-body font-body hover:bg-accent/80 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 active:scale-95">
  Get Started
</button>




    </header>
  );
}

export default Header;
