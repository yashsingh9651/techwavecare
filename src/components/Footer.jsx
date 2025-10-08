"use client";
import React from "react";
import Link from "next/link";

const Footer = () => {
  const supportLinks = [
    { name: "Technical Services", href: "/services" },
    { name: "Wi-Fi Issues", href: "/services/wifi-connectivity" },
    { name: "Printer Problems", href: "/services/printer-problems" },
    { name: "Emergency Services", href: "/contact" },
  ];

  return (
    <footer className="bg-neutral-950 text-white border-t border-gray-800">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 md:px-6 lg:px-10 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <Link href="/" className="text-2xl font-bold text-white font-poppins hover:text-blue-400 transition-colors">
                TechWaveCare
              </Link>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your trusted partner in IT management, infrastructure, optimization, and security. 
              We provide innovative, scalable, and secure IT solutions to help businesses thrive 
              in the digital landscape.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 my-6">
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-gray-300 text-sm">(647) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-300 text-sm">info@techwavecare.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-300 text-sm">Toronto, Ontario, Canada</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services/cloud-storage" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Cloud Storage Access
                </Link>
              </li>
              <li>
                <Link href="/services/internet-outages" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Internet Outage Resolution
                </Link>
              </li>
              <li>
                <Link href="/services/software-installation" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Software Installation
                </Link>
              </li>
              <li>
                <Link href="/services/smart-tv-setup" className="text-gray-300 hover:text-blue-400 transition-colors">
                  TV & Display Installation
                </Link>
              </li>
              <li>
                <Link href="/services/mobile-phone-setup" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Mobile Phone Setup
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-blue-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Book Service
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Installation Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Emergency Repair
                </Link>
              </li>
            </ul>
            {/* Emergency Contact */}
            <div className="mt-6 p-4 bg-blue-600/10 border border-blue-600/20 rounded-lg">
              <h4 className="text-sm font-semibold text-blue-400 mb-2">Emergency Support</h4>
              <p className="text-xs text-gray-300 mb-2">Critical IT issues? We're here 24/7</p>
              <a 
                href="tel:+16471234567" 
                className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
              >
                Call Now: (647) 123-4567
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer - Updated */}
      <div className="bg-neutral-950 py-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm text-gray-400">
              Independent IT equipment repair and maintenance provider. Not affiliated with or endorsed by any manufacturer or brand. 
              We provide third-party repair and installation services.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-blue-600 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white text-sm">
              © {new Date().getFullYear()} TechWaveCare. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-2 md:mt-0">
              <Link href="/privacy" className="text-white text-sm hover:text-blue-200 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-white text-sm hover:text-blue-200 transition-colors">
                Terms of Service
              </Link>
              <Link href="/contact" className="text-white text-sm hover:text-blue-200 transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;