import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Pomodoro – Food Delivery System",
    desc: "Full-stack MERN app with cart, authentication, and ordering system.",
    github: "https://github.com/khushi0402/Pomodoro-main",
    live: "",
  },
  {
    title: "Chat App",
    desc: "Real-time chat application using Socket programming.",
    github: "https://github.com/khushi0402/Chat-App",
    live: "",
  },
  {
    title: "Storix – Google Drive Clone",
    desc: "File storage system built using FastAPI and Python.",
    github: "https://github.com/khushi0402/Storix",
    live: "",
  },
  {
    title: "K-Sign – Document Signature",
    desc: "Secure document signing app using FastAPI backend.",
    github: "https://github.com/khushi0402/KSign",
    live: "",
  },
  {
    title: "Learnix – Mentorship Platform",
    desc: "1:1 mentor-student platform using React, FastAPI & Supabase.",
    github: "https://github.com/khushi0402/Learnix",
    live: "",
  },
];

export default function Projects() {
  return (
    <div id="projects" className="min-h-screen px-6 py-20">

      {/* Heading */}
      <motion.h2
        className="text-3xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        My Projects
      </motion.h2>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

        {projects.map((proj, index) => (
          <motion.div
            key={index}
            className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 hover:scale-105 hover:shadow-purple-500/30 hover:shadow-xl transition"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Title */}
            <h3 className="text-xl font-semibold mb-2">
              {proj.title}
            </h3>

            {/* Description */}
            <p className="text-gray-300 mb-4">
              {proj.desc}
            </p>

            {/* Buttons */}
            <div className="flex gap-3 flex-wrap">

              {/* GitHub */}
              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1 text-sm border border-white rounded-full hover:bg-white hover:text-black transition flex items-center gap-1"
              >
                <FaGithub /> GitHub
              </a>

              {/* Live (only if available) */}
              {proj.live && (
                <a
                  href={proj.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1 text-sm border border-white rounded-full hover:bg-white hover:text-black transition flex items-center gap-1"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              )}

            </div>
          </motion.div>
        ))}

      </div>
    </div>
  );
}