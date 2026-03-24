import { useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("home");

  const navItems = ["home", "about", "projects", "contact"];

  return (
    <nav className="fixed top-0 w-full backdrop-blur-md bg-white/10 border-b border-white/20 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-xl font-bold">Khushi</h1>

        <ul className="flex gap-6 text-sm">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                onClick={() => setActive(item)}
                className={`capitalize transition ${
                  active === item ? "text-purple-400" : "hover:text-gray-300"
                }`}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

      </div>
    </nav>
  );
}