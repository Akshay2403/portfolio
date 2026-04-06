"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { FiExternalLink, FiGithub, FiCheckCircle } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    image: "/images/ai-description.png",
    title: "AI-Powered Job Description",
    description:
      "OpenRouter API auto-generates professional job descriptions from a job title, reducing manual effort.",
  },
  {
    id: 2,
    image: "/images/newjob.png",
    title: "Real-Time Data Sync",
    description:
      "Firebase `onSnapshot` instantly updates job listings without page refresh.",
  },
  {
    id: 3,
    image: "/images/crud.png",
    title: "Full CRUD + Application Management",
    description:
      "Recruiters can create, edit, delete jobs and track applicants in one dashboard.",
  },
  {
    id: 4,
    image: "/images/profile.png",
    title: "User Profile & Job Stats",
    description:
      "View your profile, total posted jobs, and connected LinkedIn link.",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50"
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Career Architect Section */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Career <span className="gradient-text">Architect</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            A full-stack recruitment platform featuring AI-generated job
            descriptions (OpenRouter API), real-time Firebase sync, Google
            OAuth, and a recruiter dashboard for complete job &amp; applicant
            management.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden mb-16"
        >
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            loop={true}
            spaceBetween={0}
            slidesPerView={1}
            className="w-full"
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="w-full bg-slate-200 flex justify-center p-4">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-auto max-h-[500px] object-contain rounded-lg shadow-md"
                  />
                </div>
                <div className="p-6 md:p-8 text-center">
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">
                    {slide.title}
                  </h3>
                  <p className="text-slate-600 max-w-2xl mx-auto">
                    {slide.description}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-20">
          <a
            href="https://career-architect-ah20csycz-akshay2403s-projects.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-full flex items-center gap-2 hover:shadow-lg transition"
          >
            <FiExternalLink /> Live Demo
          </a>
          <a
            href="https://github.com/Akshay2403/career-architect"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-blue-600 text-blue-600 px-6 py-3 rounded-full flex items-center gap-2 hover:bg-blue-50 transition"
          >
            <FiGithub /> GitHub Repository
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Other <span className="gradient-text">Client Projects</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition">
              <h4 className="text-xl font-bold text-slate-800 mb-3">
                Candid-I (Job Portal - Singapore Client)
              </h4>
              <ul className="space-y-2 text-slate-700">
                <li className="flex gap-2">
                  <FiCheckCircle className="text-blue-500 mt-1 flex-shrink-0" />{" "}
                  Contributed to frontend development using React.js
                </li>
                <li className="flex gap-2">
                  <FiCheckCircle className="text-blue-500 mt-1 flex-shrink-0" />{" "}
                  Built reusable components for maintainability & scalability
                </li>
                <li className="flex gap-2">
                  <FiCheckCircle className="text-blue-500 mt-1 flex-shrink-0" />{" "}
                  Focused on UI performance optimization
                </li>
              </ul>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition">
              <h4 className="text-xl font-bold text-slate-800 mb-3">
                MyMTN (Nigerian Telecom Application)
              </h4>
              <ul className="space-y-2 text-slate-700">
                <li className="flex gap-2">
                  <FiCheckCircle className="text-blue-500 mt-1 flex-shrink-0" />{" "}
                  Developed mobile UI components using React Native for Android
                  & iOS
                </li>
                <li className="flex gap-2">
                  <FiCheckCircle className="text-blue-500 mt-1 flex-shrink-0" />{" "}
                  Translated Figma designs into production-ready interfaces with
                  high accuracy
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
