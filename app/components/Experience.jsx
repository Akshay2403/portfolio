"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FiCheckCircle } from "react-icons/fi";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const responsibilities = [
    "Developed reusable React components for client-based web applications",
    "Built responsive and optimized user interfaces for better performance across devices",
    "Integrated APIs and handled dynamic data rendering",
    "Debugged and optimized applications to improve stability and performance",
    "Participated in code reviews and followed best development practices",
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center gap-12"
        >
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <div className="bg-gradient-to-r from-slate-50 to-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-bold text-blue-700 mb-3">
                Thoughtwin IT Solution — Junior Developer
              </h3>
              <ul className="space-y-2 text-slate-700">
                {responsibilities.map((point, idx) => (
                  <li key={idx} className="flex gap-2">
                    <FiCheckCircle className="text-blue-500 mt-1 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <svg
                viewBox="0 0 400 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <rect width="400" height="400" rx="30" fill="url(#gradExp)" />
                <defs>
                  <linearGradient id="gradExp" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#EFF6FF" />
                    <stop offset="100%" stopColor="#ECFEFF" />
                  </linearGradient>
                </defs>
                {/* Laptop */}
                <rect
                  x="100"
                  y="160"
                  width="200"
                  height="130"
                  rx="8"
                  fill="#1E293B"
                />
                <rect
                  x="110"
                  y="170"
                  width="180"
                  height="90"
                  rx="4"
                  fill="#0F172A"
                />
                {/* Code lines on screen */}
                <rect
                  x="125"
                  y="185"
                  width="70"
                  height="6"
                  rx="3"
                  fill="#38BDF8"
                  opacity="0.8"
                />
                <rect
                  x="125"
                  y="200"
                  width="100"
                  height="6"
                  rx="3"
                  fill="#818CF8"
                  opacity="0.8"
                />
                <rect
                  x="125"
                  y="215"
                  width="50"
                  height="6"
                  rx="3"
                  fill="#2DD4BF"
                  opacity="0.8"
                />
                <rect
                  x="125"
                  y="230"
                  width="80"
                  height="6"
                  rx="3"
                  fill="#F472B6"
                  opacity="0.8"
                />
                {/* Keyboard */}
                <rect
                  x="115"
                  y="260"
                  width="170"
                  height="6"
                  rx="3"
                  fill="#475569"
                />
                {/* Briefcase icon */}
                <rect
                  x="170"
                  y="300"
                  width="60"
                  height="40"
                  rx="6"
                  fill="#3B82F6"
                />
                <rect
                  x="185"
                  y="300"
                  width="30"
                  height="12"
                  rx="2"
                  fill="#1E40AF"
                />
                <path
                  d="M190 312 L210 312 L210 330 L190 330 Z"
                  fill="#DBEAFE"
                />
                <circle cx="200" cy="321" r="4" fill="#F59E0B" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
