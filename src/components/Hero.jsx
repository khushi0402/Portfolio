import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

export default function Hero() {
  return (
    <div
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-6"
    >
      {/* LEFT TEXT */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center md:text-left"
      >
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
            Hi, I'm Khushi 
        </h1>
        
        

        <p className="mt-4 text-lg text-gray-400">
          Software Developer | Python Specialist | Full-Stack Enthusiast
        </p>

        <div className="mt-6 flex gap-4 justify-center md:justify-start">
          
          {/* Scroll to Projects */}
          <a href="#projects">
            <button className="px-6 py-2 bg-white text-black rounded-full transition transform hover:scale-110 hover:shadow-xl">
                View Projects
            </button>
            
            
          </a>

          {/* Scroll to Contact */}
          <a href="#contact">
            <button className="px-6 py-2 border border-white rounded-full hover:bg-white hover:text-black transition">
              Contact Me
            </button>
          </a>

          <a href="/resume.pdf" download>
            <button className="px-6 py-2 border border-white rounded-full hover:bg-white hover:text-black transition">
                Download Resume
            </button>
          </a>

        </div>
      </motion.div>

      {/* RIGHT IMAGE */}
      <motion.img
        src={profile}
        alt="profile"
        className="w-60 h-60 md:w-72 md:h-72 object-cover rounded-full border-4 border-white/20 shadow-lg"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      />
    </div>
  );
}