"use client";

import Image from "next/image";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDownload,
  FiPhone,
} from "react-icons/fi";
import { motion } from "framer-motion";

export default function Hero() {
  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-cyan-50 py-16 md:py-24">
      <div className="absolute inset-0 z-0 opacity-25">
        <Image
          src="/images/coding-bg.jpg"
          alt="Coding setup background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          className="flex flex-col-reverse md:flex-row items-center justify-between gap-12"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <div className="text-center md:text-left flex-1">
            <motion.p
              variants={fadeUp}
              className="text-blue-600 font-semibold mb-2"
            >
              Hi, I'm
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-3"
            >
              Akshay <span className="gradient-text">Sharma</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-xl md:text-2xl text-slate-700 font-medium mb-2"
            >
              Frontend Developer (React / Next.js)
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-blue-600 font-semibold mb-6"
            >
              📍 Indore, (M.P) India
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap justify-center md:justify-start gap-4 mb-8"
            >
              <a
                href="https://docs.google.com/document/d/1EZTVJ93gujlCgzILhwrA4awjuBBeGrm79Y7JO6T8rZc/preview"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-full flex items-center gap-2"
              >
                View Resume
              </a>
              <a
                href="mailto:akshay24sharma03@gmail.com"
                className="border border-blue-600 text-blue-600 px-6 py-3 rounded-full flex items-center gap-2 hover:bg-blue-50 hover:scale-105 transition-all duration-200"
              >
                <FiMail /> Email Me
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex justify-center md:justify-start gap-5 text-2xl text-slate-600"
            >
              <a
                href="https://linkedin.com/in/akshay2403sharma"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 hover:scale-110 transition"
              >
                <FiLinkedin />
              </a>
              <a
                href="https://github.com/Akshay2403
"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 hover:scale-110 transition"
              >
                <FiGithub />
              </a>
              <a
                href="tel:+917089330683"
                className="hover:text-blue-600 hover:scale-110 transition"
              >
                <FiPhone />
              </a>
            </motion.div>
          </div>

          <motion.div variants={fadeUp} className="flex-1 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 blur-xl opacity-60 animate-pulse" />
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                <Image
                  src="/images/akshay-photo.PNG"
                  alt="Akshay Sharma"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
