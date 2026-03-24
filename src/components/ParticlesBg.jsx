import Particles from "react-tsparticles";

export default function ParticlesBg() {
  return (
    <Particles
      options={{
        background: { color: "#000" },
        particles: {
          number: { value: 50 },
          size: { value: 2 },
          move: { enable: true, speed: 1 },
          opacity: { value: 0.3 },
        },
      }}
      className="fixed top-0 left-0 w-full h-full -z-10"
    />
  );
}