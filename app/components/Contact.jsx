"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  FiMail,
  FiPhone,
  FiLinkedin,
  FiGithub,
  FiMapPin,
} from "react-icons/fi";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center gap-12"
        >
          {/* Left side - Contact Info */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <div className="space-y-4 text-slate-700">
              <p className="flex items-center justify-center md:justify-start gap-3">
                <FiMail className="text-blue-600 text-xl" />
                <a
                  href="mailto:akshay24sharma03@gmail.com"
                  className="hover:text-blue-600"
                >
                  akshay24sharma03@gmail.com
                </a>
              </p>
              <p className="flex items-center justify-center md:justify-start gap-3">
                <FiPhone className="text-blue-600 text-xl" />
                <a href="tel:7089330683" className="hover:text-blue-600">
                  +917089330683
                </a>
              </p>
              <p className="flex items-center justify-center md:justify-start gap-3">
                <FiLinkedin className="text-blue-600 text-xl" />
                <a
                  href="https://linkedin.com/in/akshay2403sharma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600"
                >
                  linkedin.com/in/akshay2403sharma
                </a>
              </p>
              <p className="flex items-center justify-center md:justify-start gap-3">
                <FiGithub className="text-blue-600 text-xl" />
                <a
                  href="https://github.com/Akshay2403"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600"
                >
                  github.com/Akshay2403
                </a>
              </p>
              <p className="flex items-center justify-center md:justify-start gap-3">
                <FiMapPin className="text-blue-600 text-xl" />
                Indore, (M.P) India
              </p>
            </div>
          </div>

          {/* Right side - SVG Illustration (Contact/Email) */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <svg
                viewBox="0 0 400 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <rect
                  width="400"
                  height="400"
                  rx="30"
                  fill="url(#gradContact)"
                />
                <defs>
                  <linearGradient id="gradContact" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E0F2FE" />
                    <stop offset="100%" stopColor="#CFFAFE" />
                  </linearGradient>
                </defs>
                {/* Envelope */}
                <rect
                  x="100"
                  y="150"
                  width="200"
                  height="120"
                  rx="12"
                  fill="#3B82F6"
                />
                <path
                  d="M100 150 L200 220 L300 150"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="6"
                />
                <rect
                  x="100"
                  y="150"
                  width="200"
                  height="120"
                  rx="12"
                  fill="none"
                  stroke="#1E40AF"
                  strokeWidth="4"
                />
                {/* Paper inside */}
                <rect
                  x="130"
                  y="180"
                  width="60"
                  height="8"
                  rx="4"
                  fill="#FBBF24"
                />
                <rect
                  x="130"
                  y="195"
                  width="90"
                  height="6"
                  rx="3"
                  fill="#FBBF24"
                />
                <rect
                  x="130"
                  y="207"
                  width="70"
                  height="6"
                  rx="3"
                  fill="#FBBF24"
                />
                {/* Location pin */}
                <path
                  d="M200 290 C200 290 180 270 180 250 C180 238 188 230 200 230 C212 230 220 238 220 250 C220 270 200 290 200 290Z"
                  fill="#EF4444"
                />
                <circle cx="200" cy="250" r="6" fill="#FFFFFF" />
                {/* Social dots */}
                <circle cx="160" cy="320" r="8" fill="#3B82F6" />
                <circle cx="200" cy="320" r="8" fill="#06B6D4" />
                <circle cx="240" cy="320" r="8" fill="#8B5CF6" />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Footer copyright line */}
        <div className="border-t border-blue-200 mt-12 pt-8 text-center text-slate-500">
          <p>
            © {new Date().getFullYear()} Akshay Sharma. Built with Next.js &
            Tailwind CSS.
          </p>
        </div>
      </div>
    </section>
  );
}
