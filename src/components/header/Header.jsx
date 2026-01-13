import React, { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-gray-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-xl font-bold">MY PORTFOLIO</h1>

        {/* Hamburger (Mobile & Tablet) */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Menu */}
        <ol className="hidden md:flex gap-8">
          <li><a href="#home" className="hover:text-cyan-400">HOME</a></li>
          <li><a href="#skills" className="hover:text-cyan-400">SKILLS</a></li>
          <li><a href="#projects" className="hover:text-cyan-400">PROJECTS</a></li>
          <li><a href="#contact" className="hover:text-cyan-400">CONTACT</a></li>
        </ol>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ol className="md:hidden bg-gray-900 flex flex-col items-center gap-6 py-6">
          <li><a href="#home" onClick={() => setOpen(false)}>HOME</a></li>    
          <li><a href="#skills" onClick={() => setOpen(false)}>SKILLS</a></li>
          <li><a href="#projects" onClick={() => setOpen(false)}>PROJECTS</a></li>
          <li><a href="#contact" onClick={() => setOpen(false)}>CONTACT</a></li>
        </ol>
      )}
    </header>
  );
};

export default Header;
