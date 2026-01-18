"use client";
import { ReactLenis } from "lenis/react";

export default function LenisWrapper({ children }) {
  const lenisOptions = {
    duration: 1.2,   // Speed of the scroll (in seconds)
    lerp: 1,       // "Heaviness" - lower is smoother/slower to stop
    wheelMultiplier: 1, 
    smoothWheel: true,
  };

  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  );
}