"use client";
import React, { useState } from "react";
import { motion } from "motion/react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    urgency: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        urgency: "",
        message: ""
      });
    }, 2000);
  };

  const services = [
    "Printer Repair & Maintenance",
    "Computer Hardware Repair", 
    "Network Equipment Service",
    "TV & Display Installation",
    "Office Equipment Maintenance",
    "Smart Device Installation",
    "Security System Installation",
    "Data Recovery Service",
    "Other Equipment Repair"
  ];

  const contactMethods = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: "Talk to Expert – Start Chat",
      description: "Speak directly with our repair technicians",
      contact: "(647) 123-4567",
      hours: "Mon-Fri: 8AM-8PM, Sat-Sun: 10AM-6PM",
      action: "Call Now"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Email Service Request",
      description: "Send detailed repair request via email",
      contact: "info@techwavecare.com",
      hours: "Response within 4 hours",
      action: "Send Email"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      title: "Talk to Expert – Start Chat",
      description: "Instant chat with repair experts",
      contact: "Available on website",
      hours: "24/7 Chat Available",
      action: "Start Chat"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "On-Site Repair Service",
      description: "We come to your location for repairs",
      contact: "Toronto & GTA",
      hours: "Same-day service available",
      action: "Book Service"
    }
  ];

  const serviceAreas = [
    "Toronto", "Mississauga", "Brampton", "Markham", "Vaughan", 
    "Richmond Hill", "Oakville", "Burlington", "Hamilton", "Pickering",
    "Ajax", "Whitby", "Oshawa", "Milton", "Georgetown"
  ];

  const faqData = [
    {
      question: "Do you provide on-site repair services?",
      answer: "Yes! We provide on-site repair services throughout Toronto & GTA. We bring our tools and expertise directly to your location for convenient equipment repair."
    },
    {
      question: "What are your repair service rates?",
      answer: "Our rates vary by service type. Basic equipment repair starts at $89, with emergency rates for urgent issues. Contact us for a detailed repair quote."
    },
    {
      question: "Do you repair both business and home equipment?",
      answer: "Absolutely! Our technicians repair equipment for both residential and commercial clients. We service all major brands and equipment types."
    },
    {
      question: "How quickly can you respond to equipment emergencies?",
      answer: "For equipment emergencies (system failures, critical breakdowns), we aim to respond within 1 hour, 24/7. Standard repairs are typically scheduled within 4-24 hours."
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="bg-white min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6 lg:px-10">
          <div className="text-center animate-fade-up">
            <h1 className="text-4xl md:text-6xl font-bold text-neutral-950 mb-6">
              Get Professional <span className="text-blue-600">Repair Service Today</span>
            </h1>
            <p className="text-xl text-neutral-800 max-w-3xl mx-auto leading-relaxed">
              Local IT equipment repair and maintenance in Toronto & GTA. Professional installation, 
              repair, and maintenance services for your business and home equipment.
            </p>
          </div>

          {/* Emergency Banner - Updated */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-red-600 text-white p-4 rounded-2xl my-12 text-center"
          >
            <div className="flex items-center justify-center space-x-3 mb-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.232 15.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <h3 className="text-lg font-bold">Critical Equipment Emergency?</h3>
            </div>
            <p className="text-sm mb-3">System failure? Equipment breakdown? Need immediate repair service?</p>
            <a 
              href="tel:+16471234567" 
              className="inline-flex items-center bg-white text-red-600 px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Emergency Repair: (647) 123-4567
            </a>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 md:px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Multiple Ways to Reach Our Experts
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Choose the contact method that works best for you. We're here to repair your equipment 24/7.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-black/10 backdrop-blur-md border border-black/20 rounded-2xl p-6 text-center hover:bg-black/15 transition-all duration-300"
              >
                <div className="text-blue-200 mb-4 flex justify-center">
                  {method.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{method.title}</h3>
                <p className="text-blue-100 text-sm mb-3">{method.description}</p>
                <p className="text-white font-semibold mb-1">{method.contact}</p>
                <p className="text-blue-200 text-xs mb-4">{method.hours}</p>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-400 transition-colors">
                  {method.action}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-black/5 backdrop-blur-sm border border-black/10 rounded-2xl p-8"
            >
              <h2 className="text-2xl font-bold text-neutral-950 mb-6">Book a Service</h2>
              
              {submitStatus === "success" && (
                <div className="bg-green-600/20 border border-green-500 text-green-400 p-4 rounded-lg mb-6">
                  <p className="font-semibold">Service request sent successfully!</p>
                  <p className="text-sm">We'll contact you within 4 hours to schedule your repair.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-950 text-sm font-semibold mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-black/10 border border-black/20 rounded-lg text-neutral-950 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-950 text-sm font-semibold mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-black/10 border border-black/20 rounded-lg text-neutral-950 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="(647) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-950 text-sm font-semibold mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-black/10 border border-black/20 rounded-lg text-neutral-950 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-950 text-sm font-semibold mb-2">Service Needed</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-black/10 border border-black/20 rounded-lg text-neutral-950 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-neutral-950 text-sm font-semibold mb-2">Urgency Level</label>
                    <select
                      name="urgency"
                      value={formData.urgency}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-black/10 border border-black/20 rounded-lg text-neutral-950 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select urgency</option>
                      <option value="low">Low - Within a week</option>
                      <option value="medium">Medium - Within 2-3 days</option>
                      <option value="high">High - Within 24 hours</option>
                      <option value="emergency">Emergency - ASAP</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-950 text-sm font-semibold mb-2">Describe Your Equipment Issue *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-black/10 border border-black/20 rounded-lg text-neutral-950 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Please describe your equipment issue in detail. Include the device model, what's not working, and when the problem started."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 cursor-pointer text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Booking Service...
                    </>
                  ) : (
                    "Book Service"
                  )}
                </button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              {/* Business Hours */}
              <div className="bg-black/5 backdrop-blur-sm border border-black/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-neutral-950 mb-4">Business Hours</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-neutral-800">Monday - Friday</span>
                    <span className="text-neutral-950 font-semibold">8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-800">Saturday - Sunday</span>
                    <span className="text-neutral-950 font-semibold">10:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-800">Emergency Assistance</span>
                    <span className="text-green-400 font-semibold">24/7 Available</span>
                  </div>
                </div>
              </div>

              {/* Service Areas */}
              <div className="bg-black/5 backdrop-blur-sm border border-black/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-neutral-950 mb-4">Service Areas</h3>
                <p className="text-neutral-800 mb-4">We provide on-site and remote support across the Greater Toronto Area:</p>
                <div className="grid grid-cols-2 gap-2">
                  {serviceAreas.map((area, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span className="text-neutral-800 text-sm">{area}</span>
                    </div>
                  ))}
                </div>
                <p className="text-blue-600 text-sm mt-4">
                  Don't see your area? Contact us - we may still be able to help remotely!
                </p>
              </div>

              {/* Response Times */}
              <div className="bg-black/5 backdrop-blur-sm border border-black/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-neutral-950 mb-4">Response Times</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div>
                      <span className="text-neutral-950 font-semibold">Emergency Issues:</span>
                      <span className="text-neutral-800 ml-2">Within 1 hour</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                    <div>
                      <span className="text-neutral-950 font-semibold">Urgent Issues:</span>
                      <span className="text-neutral-800 ml-2">Within 4 hours</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                    <div>
                      <span className="text-neutral-950 font-semibold">Standard Support:</span>
                      <span className="text-neutral-800 ml-2">Within 24 hours</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Address */}
              <div className="bg-black/5 backdrop-blur-sm border border-black/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-neutral-950 mb-6">Our Location</h2>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 text-blue-600 mt-1">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-neutral-950 font-semibold">Business Address</h3>
                      <p className="text-neutral-800">
                        123 Tech Service Drive<br />
                        Toronto, ON M5V 3A8<br />
                        Canada
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 text-blue-600 mt-1">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-neutral-950 font-semibold">Local Phone Number</h3>
                      <p className="text-neutral-800">
                        <a href="tel:+14165551234" className="hover:text-blue-600 transition-colors">
                          (416) 555-1234
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 md:px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Quick answers to common questions about our equipment repair services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqData.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-black/10 backdrop-blur-md border border-black/20 rounded-2xl p-6"
              >
                <h3 className="text-lg font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default ContactPage;
