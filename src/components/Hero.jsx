"use client";
import React, { useState, useEffect, useRef } from "react";
import { BackgroundBeams } from "./ui/background-beams";
import { TypewriterEffect } from "./ui/typewriter-effect";
import Link from "next/link";
import Image from "next/image";

const typewriterTexts = [
  "Professional IT Equipment Repair & Maintenance",
  "Local Printer Repair & Installation Services",
  "Commercial Hardware Maintenance Experts",
];

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current);
      }
    };
  }, []);
  return (
    <div
      ref={heroRef}
      className="min-h-screen md:h-[40rem] w-full bg-neutral-950 antialiased pt-16 md:pt-0"
    >
      <div className="flex flex-col z-50 md:flex-row px-4 h-full md:px-10 items-center container mx-auto justify-center relative py-8 md:py-0">
        <div
          className={`w-full md:w-2/3 space-y-4 md:space-y-6 text-center md:text-left transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
        >
          <div
            className={`transition-all duration-1000 delay-200 transform ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <TypewriterEffect
              words={typewriterTexts}
              className="text-4xl md:text-6xl font-bold font-heading text-white"
              typeSpeed={100}
              deleteSpeed={50}
              pauseTime={3000}
            />
          </div>
          <p className="text-xl text-gray-300 leading-relaxed font-inter max-w-2xl animate-fade-up-delay-400">
            Professional equipment repair and maintenance services for businesses across Toronto & GTA.
            Our certified technicians provide on-site installation and repair services for all your IT equipment needs.
          </p>

          {/* Service highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl animate-fade-up-delay-600">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-gray-300">On-Site Equipment Repair</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-gray-300">Professional Installation Services</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-gray-300">Equipment Maintenance & Repair</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-gray-300">Local Toronto Service</span>
            </div>
          </div>

          {/* CTA Buttons - Updated to compliant language */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up-delay-800">
            <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all duration-300 hover:scale-105 shadow-lg">
              Book Repair Service
            </button>
            <Link href="/contact" className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-neutral-950 transition-all duration-300">
              Request Service Quote
            </Link>
          </div>
        </div>
        <div
          className={`w-full md:w-1/3 h-64 md:h-4/5 mt-8 md:mt-0 transition-all duration-1000 delay-1000 self-baseline-last transform ${
            isVisible ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
          }`}
        >
          <Image
            width={500}
            height={500}
            src="/person.png"
            alt="Description of image"
            className="w-full object-contain relative z-50 h-full"
          />
        </div>
      </div>
      <BackgroundBeams />
    </div>
  );
}
