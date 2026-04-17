"use client";
import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 p-5 flex justify-between items-center mix-blend-difference">
      <div className="text-xl font-bold uppercase z-50 relative">Get Hyped</div>

      {/* Hamburger Button */}
      <button
        className="z-50 relative flex flex-col justify-center items-center w-8 h-8 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span
          className={`block absolute h-[2px] w-full bg-white transition-all duration-300 ease-in-out ${isOpen ? "rotate-45" : "-translate-y-2"}`}
        ></span>
        <span
          className={`block absolute h-[2px] w-full bg-white transition-all duration-300 ease-in-out ${isOpen ? "opacity-0" : "opacity-100"}`}
        ></span>
        <span
          className={`block absolute h-[2px] w-full bg-white transition-all duration-300 ease-in-out ${isOpen ? "-rotate-45" : "translate-y-2"}`}
        ></span>
      </button>

      {/* Full Screen Menu Overlay */}
      <div
        className={`fixed inset-0 bg-[#0f0f0f] flex flex-col justify-center px-10 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <nav className="flex flex-col gap-6 text-5xl font-black uppercase tracking-tighter">
          <Link href="#expertise" onClick={() => setIsOpen(false)}>
            Expertises
          </Link>
          <Link href="#work" onClick={() => setIsOpen(false)}>
            Work
          </Link>
          <Link href="#about" onClick={() => setIsOpen(false)}>
            About
          </Link>
          <Link href="#contact" onClick={() => setIsOpen(false)}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
