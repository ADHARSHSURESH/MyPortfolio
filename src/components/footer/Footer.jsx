import React from "react";

const Footer = () => {
  return (
    <>
    <section id="contact" className="bg-gray-950 text-white py-16 px-6">
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Contact Us
      </h1>

      {/* Contact Info Boxes */}
      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-16">
        <div className="border border-gray-700 rounded-xl p-6 text-center hover:border-cyan-400 transition">
          <i className="fa-solid fa-location-dot text-3xl text-cyan-400 mb-3"></i>
          <h2 className="text-lg font-semibold">Location</h2>
          <p className="text-gray-400 text-sm">
            15/127 Keelasankaran Kuzhi
          </p>
        </div>

        <div className="border border-gray-700 rounded-xl p-6 text-center hover:border-cyan-400 transition">
          <i className="fa-solid fa-envelope text-3xl text-cyan-400 mb-3"></i>
          <h2 className="text-lg font-semibold">Gmail</h2>
          <p className="text-gray-400 text-sm">
            adharshsr2003@gmail.com
          </p>
        </div>

        <div className="border border-gray-700 rounded-xl p-6 text-center hover:border-cyan-400 transition">
          <i className="fa-solid fa-phone-volume text-3xl text-cyan-400 mb-3"></i>
          <h2 className="text-lg font-semibold">Mobile</h2>
          <p className="text-gray-400 text-sm">
            +91 8300225173
          </p>
        </div>

        <div className="border border-gray-700 rounded-xl p-6 text-center hover:border-cyan-400 transition">
          <i className="fa-brands fa-linkedin text-3xl text-cyan-400 mb-3"></i>
          <h2 className="text-lg font-semibold">LinkedIn</h2>
          <p className="text-gray-400 text-sm">
            Pon Adharsh SR
          </p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <input
            type="email"
            placeholder="Email"
            className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400"
          />
          <input
            type="text"
            placeholder="Name"
            className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <input
            type="text"
            placeholder="Phone Number"
            className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400"
          />
          <input
            type="text"
            placeholder="Address"
            className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <input
            type="text"
            placeholder="Message"
            className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400"
          />
          <button className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold rounded-lg px-6 py-3 transition">
            Submit
          </button>
        </div>
      </div>
      <p className="text-gray-400 text-sm text-center mt-10 max-w-3xl mx-auto">
  Disclaimer: This portfolio website is created for educational and demonstration purposes only.
  All projects and information represent my personal learning and skills.
  Logos and images used belong to their respective owners.
</p>

    </section>
    
    </>
    
  );
};

export default Footer;
