import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div
      id="about"
      className="min-h-screen flex items-center justify-center px-6"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-4xl p-8 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-lg">

        <h2 className="text-3xl font-bold mb-6 text-center">About Me</h2>

        <p className="text-gray-300 leading-relaxed text-lg">
          I'm a <span className="text-white font-semibold">MCA graduate</span> and aspiring 
          <span className="text-white font-semibold"> Software Developer</span>, currently working as a 
          <span className="text-white font-semibold"> Python Developer Intern</span>. 
          I specialize in building scalable backend systems, RESTful APIs, and full-stack applications 
          using modern technologies.
        </p>

        <p className="text-gray-400 mt-4 leading-relaxed">
          I am passionate about writing clean and efficient code, solving real-world problems, and 
          continuously learning new technologies. With a proactive mindset and strong problem-solving skills, 
          I aim to create impactful digital solutions and grow as a versatile tech professional.
        </p>

      </div>
    </motion.div>
  );
}