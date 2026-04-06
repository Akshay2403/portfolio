"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiFirebase,
  SiGit,
  SiFigma,
} from "react-icons/si";
import { FaHtml5, FaCss3Alt, FaCloud } from "react-icons/fa";

const skills = [
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  { name: "JavaScript (ES6+)", icon: SiJavascript, color: "#F7DF1E" },
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "Redux Toolkit", icon: SiRedux, color: "#764ABC" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", icon: SiExpress, color: "#000000" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "Git & GitHub", icon: SiGit, color: "#F05032" },
  { name: "REST APIs", icon: FaCloud, color: "#3B82F6" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Tools and technologies I work with to build modern web applications
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="bg-white border border-slate-200 rounded-xl p-4 text-center hover:shadow-lg hover:border-blue-300 transition-all duration-200 group"
            >
              <div className="flex justify-center mb-3">
                <skill.icon
                  className="w-10 h-10 group-hover:scale-110 transition-transform"
                  style={{ color: skill.color }}
                />
              </div>
              <p className="text-sm font-medium text-slate-700">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
