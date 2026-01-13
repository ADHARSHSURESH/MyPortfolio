import React from "react";

const Main = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-gray-950 text-white flex flex-col md:flex-row items-center justify-center px-6 md:px-16 gap-10"
    >
      {/* Text Content */}
      <div className="text-center md:text-left md:w-1/2 space-y-4">
        <h1 className="text-3xl md:text-5xl font-bold">
          I am <span className="text-cyan-400">Adharsh SR</span>
        </h1> 

        <h2 className="text-xl md:text-3xl font-semibold text-gray-300">
          Java Full Stack Developer
        </h2>

        <p className="text-gray-400 max-w-md mx-auto md:mx-0">
          I am a Java Full Stack Developer skilled in Java, Spring Boot,
          React, and modern web technologies.
        </p>
        {/* Social Icons */}
        <div className="flex justify-center md:justify-start gap-6 text-2xl mt-4">
          <a href="#" className="hover:text-pink-500 transition">
            <i className="fa-brands fa-square-instagram"></i>
          </a>
          <a href="#" className="hover:text-blue-500 transition">
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a href="#" className="hover:text-gray-300 transition">
            <i className="fa-brands fa-github"></i>  
          </a>
        </div>

        {/* Resume Button */}
        <div className="mt-6">
          <a
            href="/adharsh.pdf"
            download
            className="inline-block bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-6 py-3 rounded-lg transition"
          >
            Download Resume
          </a>
        </div>
      </div>

      {/* Image */}
      <div className="md:w-1/2 flex justify-center">
        <img
          src="./download.jpeg"
          alt="Profile"
          className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-cyan-400 shadow-lg"
        />
      </div>
    </section>
  );
};

export default Main;
