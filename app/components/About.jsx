"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col md:flex-row items-center gap-12"
        >
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-800">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="space-y-4 text-slate-700 leading-relaxed">
              <p>
                Frontend Developer with hands-on experience building
                production-level web applications using{" "}
                <strong>
                  React.js, JavaScript (ES6+), and modern UI frameworks
                </strong>
                . Skilled in developing scalable user interfaces, integrating
                backend services, and implementing real-time features.
              </p>
              <p>
                Experienced in working on international client projects and
                building AI-integrated applications. Strong focus on performance
                optimization, clean architecture, and user-centric design.
              </p>
              <p className="bg-white/50 p-4 rounded-lg border border-blue-100">
                💡 Prior experience in operations & customer support before
                moving fully into development.
              </p>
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
                <rect width="400" height="400" rx="30" fill="url(#gradBg)" />
                <defs>
                  <linearGradient id="gradBg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E0F2FE" />
                    <stop offset="100%" stopColor="#CFFAFE" />
                  </linearGradient>
                </defs>
                <rect
                  x="80"
                  y="180"
                  width="240"
                  height="140"
                  rx="10"
                  fill="#1E293B"
                />
                <rect
                  x="90"
                  y="190"
                  width="220"
                  height="100"
                  rx="5"
                  fill="#0F172A"
                />
                <rect
                  x="105"
                  y="210"
                  width="100"
                  height="8"
                  rx="4"
                  fill="#38BDF8"
                  opacity="0.8"
                />
                <rect
                  x="105"
                  y="230"
                  width="140"
                  height="8"
                  rx="4"
                  fill="#818CF8"
                  opacity="0.8"
                />
                <rect
                  x="105"
                  y="250"
                  width="80"
                  height="8"
                  rx="4"
                  fill="#2DD4BF"
                  opacity="0.8"
                />
                <rect
                  x="105"
                  y="270"
                  width="120"
                  height="8"
                  rx="4"
                  fill="#F472B6"
                  opacity="0.8"
                />
                {/* Keyboard */}
                <rect
                  x="100"
                  y="290"
                  width="200"
                  height="6"
                  rx="3"
                  fill="#475569"
                />
                {/* Stand */}
                <rect
                  x="170"
                  y="320"
                  width="60"
                  height="20"
                  rx="4"
                  fill="#334155"
                />
                {/* Code brackets */}
                <text
                  x="105"
                  y="205"
                  fill="#FBBF24"
                  fontSize="12"
                  fontWeight="bold"
                >{`<code>`}</text>
                <text
                  x="105"
                  y="285"
                  fill="#FBBF24"
                  fontSize="12"
                  fontWeight="bold"
                >{`</code>`}</text>
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
