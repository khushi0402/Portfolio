import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.div
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

      <p className="text-gray-400 mb-6 max-w-xl">
        I'm open to opportunities, collaborations, and internships. 
        Feel free to connect with me!
      </p>

      <div className="flex gap-4 flex-wrap justify-center">
        
        {/* Email */}
        <a href="mailto:khushitrip04@gmail.com">
          <button className="px-6 py-2 bg-white text-black rounded-full hover:scale-105 transition">
            Email Me
          </button>
        </a>

        {/* LinkedIn */}
        <a href="https://www.linkedin.com/in/khushi-tripathi-0153522a9/" target="_blank">
          <button className="px-6 py-2 border border-white rounded-full hover:bg-white hover:text-black transition">
            LinkedIn
          </button>
        </a>

        {/* GitHub */}
        <a href="https://github.com/khushi0402" target="_blank">
          <button className="px-6 py-2 border border-white rounded-full hover:bg-white hover:text-black transition">
            GitHub
          </button>
        </a>

      </div>
    </motion.div>
  );
}