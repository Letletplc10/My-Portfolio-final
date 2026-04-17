import { useState } from "react";

import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import profile from './assets/profile.jpg';

function App() {
  const [active, setActive] = useState("about");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white flex flex-col">

      {/* NAVBAR */}
      <nav className="bg-white/10 backdrop-blur-md p-4 flex justify-between items-center shadow-lg">
        <h1 className="text-xl font-bold text-pink-300">Melonie 💕</h1>

        <div className="flex flex-wrap gap-2">
          <button onClick={() => setActive("about")} className="btn">About</button>
          <button onClick={() => setActive("education")} className="btn">Education</button>
          <button onClick={() => setActive("experience")} className="btn">Hobbies</button>
          <button onClick={() => setActive("skills")} className="btn">Interests</button>
          <button onClick={() => setActive("contact")} className="btn">Contact</button>
        </div>
      </nav>

      {/* HERO */}
      <header className="text-center py-12">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold bg-gradient-to-r from-blue-200 to-pink-200 bg-clip-text text-transparent leading-tight">
          Hi, I’m Melonie 💕
        </h1>

        <p className="mt-2 text-white/80">
          Creative Developer & Designer ✨
        </p>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-grow flex flex-col items-center px-4 py-10">

        {/* SINGLE IMAGE ONLY */}
        <img
          src={profile}
          alt="Profile"
          onClick={() => {
            const pages = ["about","education","experience","skills","contact"];
            setActive(pages[Math.floor(Math.random()*pages.length)]);
          }}
          className="w-40 h-40 md:w-52 md:h-52 lg:w-60 lg:h-60 rounded-full border-4 border-pink-300 shadow-xl mb-8 cursor-pointer hover:scale-105 transition duration-300"
        />

        {/* CONTENT (ONLY ONCE) */}
        <div key={active} className="w-full max-w-6xl animate-slide">
          {active === "about" && <AboutMe />}
          {active === "education" && <Education />}
          {active === "experience" && <Experience />}
          {active === "skills" && <Skills />}
          {active === "contact" && <Contact />}
        </div>

      </main>

    </div>
  );
}

export default App;