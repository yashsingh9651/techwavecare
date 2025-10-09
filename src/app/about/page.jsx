"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function About() {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Senior IT Specialist",
      experience: "8+ years",
      specialties: [
        "Network Security",
        "System Administration",
        "Cloud Solutions",
      ],
    },
    {
      name: "Mike Chen",
      role: "Hardware Expert",
      experience: "6+ years",
      specialties: [
        "Computer Repair",
        "Hardware Diagnostics",
        "Mobile Devices",
      ],
    },
    {
      name: "Emily Rodriguez",
      role: "Software Specialist",
      experience: "7+ years",
      specialties: ["Software Installation", "Virus Removal", "Data Recovery"],
    },
    {
      name: "David Kumar",
      role: "Tech Support Manager",
      experience: "10+ years",
      specialties: ["Customer Support", "Problem Solving", "Team Leadership"],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center animate-fade-up">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                About <span className="text-blue-400">TechWaveCare</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Professional IT equipment repair and maintenance services across
                Toronto & GTA. Our certified technicians specialize in
                installation, repair, and maintenance of all types of business
                and home equipment.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-950 mb-6">
                Expert Equipment{" "}
                <span className="text-blue-600">Repair & Maintenance</span>
              </h2>
              <p className="text-lg text-neutral-800 leading-relaxed mb-6">
                For over 15 years, TechWaveCare has been Toronto's trusted
                partner for professional equipment repair and maintenance. We
                specialize in keeping your technology running smoothly through
                expert installation, repair, and maintenance services.
              </p>
              <p className="text-lg text-neutral-800 leading-relaxed mb-8">
                Our certified technicians provide on-site and in-store repair
                services for businesses and homeowners throughout the GTA. From
                printer repair to network equipment maintenance, we handle all
                your equipment service needs with precision and care.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-black/5 backdrop-blur-sm border border-black/10 rounded-xl p-8"
            >
              <h3 className="text-2xl font-bold mb-4 text-blue-600">
                Why Choose Us?
              </h3>
              <ul className="space-y-3 text-neutral-800">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  Expert technicians with years of experience
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  24/7 emergency support available
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  Transparent pricing with no hidden fees
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  Quick response times and efficient solutions
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  Satisfaction guarantee on all services
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-blue-600/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-600">
              Our Track Record
            </h2>
            <p className="text-lg text-neutral-800">
              Numbers that speak for our commitment to excellence
            </p>
          </motion.div>
          {/* Stats - Updated */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-blue-600 mb-2">2000+</div>
              <div className="text-neutral-800">Equipment Repairs Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-neutral-800">Emergency Repair Service</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-neutral-800">Successful Repair Rate</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-600">
              Meet Our Expert Team
            </h2>
            <p className="text-lg text-neutral-800">
              Certified professionals ready to solve your technical challenges
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-black/10 backdrop-blur-sm border border-black/15 rounded-xl p-6 text-center hover:border-black/25 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h3 className="text-xl font-bold mb-2 text-neutral-950">
                  {member.name}
                </h3>
                <p className="text-blue-600 mb-2">{member.role}</p>
                <p className="text-sm text-neutral-800 mb-3">
                  {member.experience} experience
                </p>
                <div className="space-y-1">
                  {member.specialties.map((specialty, idx) => (
                    <span
                      key={idx}
                      className="inline-block bg-blue-600 text-white text-xs px-2 py-1 rounded-full mr-1"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
