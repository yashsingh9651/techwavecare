"use client";
import React, { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const technicalServices = [
  {
    id: 1,
    title: "Wi-Fi Connectivity Issues",
    description:
      "Expert solutions for slow internet, dropped connections, and router problems",
    href: "/services/wifi-connectivity",
    icon: "📶",
  },
  {
    id: 2,
    title: "Weak Signal Coverage Solutions",
    description:
      "Wi-Fi extenders, mesh systems, and signal optimization for your entire home",
    href: "/services/signal-coverage",
    icon: "📡",
  },
  {
    id: 3,
    title: "Printer Problem Resolution",
    description:
      "Fix paper jams, cartridge issues, and wireless printing problems",
    href: "/services/printer-problems",
    icon: "🖨️",
  },
  {
    id: 4,
    title: "Smart TV Setup & Streaming Support",
    description:
      "App installation, streaming optimization, and connectivity solutions",
    href: "/services/smart-tv-setup",
    icon: "📺",
  },
  {
    id: 5,
    title: "Cable TV Box Error Resolution",
    description: "Fix signal loss, frozen channels, and cable box malfunctions",
    href: "/services/cable-tv-errors",
    icon: "📡",
  },
  {
    id: 6,
    title: "Computer Performance Optimization",
    description: "Speed up slow laptops and PCs with professional maintenance",
    href: "/services/pc-performance",
    icon: "💻",
  },
  {
    id: 7,
    title: "Mobile Phone Setup & Troubleshooting",
    description:
      "Expert assistance with email sync, updates, and performance issues",
    href: "/services/mobile-phone-setup",
    icon: "📱",
  },
  {
    id: 8,
    title: "Password Recovery & Account Access",
    description: "Regain access to locked accounts and forgotten passwords",
    href: "/services/password-recovery",
    icon: "🔐",
  },
  {
    id: 9,
    title: "Device Compatibility Solutions",
    description: "Resolve pairing issues between new and older technology",
    href: "/services/device-compatibility",
    icon: "🔗",
  },
  {
    id: 10,
    title: "Smart Home Device Troubleshooting",
    description:
      "Fix issues with Alexa, Google Nest, and connected thermostats",
    href: "/services/smart-home",
    icon: "🏠",
  },
  {
    id: 11,
    title: "Video Conferencing Solutions",
    description: "Fix Zoom, Teams, and other platforms for flawless meetings",
    href: "/services/video-call-issues",
    icon: "💻",
  },
  {
    id: 12,
    title: "Email Synchronization Services",
    description: "Resolve syncing issues across all your devices",
    href: "/services/email-syncing",
    icon: "📧",
  },
  {
    id: 13,
    title: "Cloud Storage Access Solutions",
    description: "Resolve issues with Google Drive, OneDrive, and iCloud",
    href: "/services/cloud-storage",
    icon: "☁️",
  },
  {
    id: 14,
    title: "Software Installation & Update Support",
    description: "Expert help with software errors and failed updates",
    href: "/services/software-installation",
    icon: "💿",
  },
  {
    id: 15,
    title: "Office Printer Solutions",
    description: "Resolve network printer issues in business environments",
    href: "/services/office-printers",
    icon: "🖨️",
  },
  {
    id: 16,
    title: "VPN Connection Troubleshooting",
    description: "Fix VPN drops and connection problems for remote workers",
    href: "/services/vpn-issues",
    icon: "🔒",
  },
  {
    id: 17,
    title: "Internet Outage Resolution",
    description:
      "Expert assistance with Rogers, Bell, Shaw, and Telus service issues",
    href: "/services/internet-outages",
    icon: "🌐",
  },
  {
    id: 18,
    title: "Power Surge Protection",
    description: "Prevent damage to electronics during electrical surges",
    href: "/services/power-surge-protection",
    icon: "⚡",
  },
  {
    id: 19,
    title: "Home Security System Support",
    description: "Resolve false alarms and app connectivity issues",
    href: "/services/security-systems",
    icon: "🔒",
  },
  {
    id: 20,
    title: "Smart Appliance Troubleshooting",
    description: "Fix app connectivity for smart fridges, washers, and more",
    href: "/services/smart-appliances",
    icon: "🏠",
  },
];

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const servicesRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (servicesRef.current) {
      observer.observe(servicesRef.current);
    }

    return () => {
      if (servicesRef.current) {
        observer.unobserve(servicesRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={servicesRef}
      className="relative w-full overflow-hidden bg-neutral-950"
    >
      <div className="container text-white mx-auto h-full w-full px-4 md:px-6 lg:px-10 py-8 md:py-12 lg:py-20">
        <div className="text-center relative z-50 mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-blue-400">Repair & Maintenance</span>{" "}
            Services
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-fade-up-delay-200">
            Professional IT equipment repair, installation, and maintenance
            services. We fix what's broken and keep your technology running
            smoothly.
          </p>
        </div>
        <h1
          className={`text-sm md:text-lg relative z-20 max-w-fit transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          Our Services
        </h1>
        <h1
          className={cn(
            `text-2xl md:text-4xl lg:text-5xl my-4 md:my-6 font-semibold max-w-fit text-blue-500 relative z-20 transition-all duration-1000 delay-200 transform ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`
          )}
        >
          Common Technical Problems <br /> We Solve Daily
        </h1>
        <p
          className={`text-sm md:text-base lg:text-lg max-w-7xl relative z-20 transition-all duration-1000 delay-400 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          From Wi-Fi connectivity issues to smart home device problems, our
          expert technicians solve the most common technology challenges that
          Canadian households and businesses face every day.
        </p>

        {/* Services Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mt-6 md:mt-8 transition-all duration-1000 delay-500 relative z-40 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {technicalServices.map((service, index) => (
            <Link
              key={service.id}
              href={service.href}
              className="group block hover:-translate-y-2 duration-500 w-full"
            >
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl md:rounded-2xl p-4 md:p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer h-full flex flex-col">
                {/* Icon */}
                <div className="text-blue-400 group-hover:text-blue-300 transition-colors mb-4 text-2xl">
                  {service.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-blue-100 transition-colors mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed group-hover:text-gray-300 transition-colors">
                    {service.description}
                  </p>
                </div>

                {/* Arrow */}
                <div className="opacity-0 group-hover:opacity-100 flex justify-end mt-4 transition-opacity duration-300">
                  <div className="bg-blue-500 p-2 rounded-full text-white">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-12 transition-all relative z-40 duration-1000 delay-700 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-4">
              Don't See Your Problem Listed?
            </h3>
            <p className="text-gray-300 text-base mb-6 max-w-2xl mx-auto">
              Our experienced technicians can help with virtually any technology
              issue. Contact us for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-neutral-950 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Get Consultation
              </Link>
              <Link
                href="tel:6471234567"
                className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-neutral-950 transition-all duration-300"
              >
                Call Now: (647) 123-4567
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
