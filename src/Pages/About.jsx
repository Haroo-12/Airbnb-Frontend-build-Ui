import React from "react";
import Aboutimage from '../assets/Images/About.webp'
const About = () => {
  return (
    <section className=" text-black py-20 px-6 md:px-16">
      
      {/* Heading */}
      <div className="max-w-5xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          About Us
        </h1>
        <p className=" text-lg">
          We create simple, beautiful experiences that feel natural and human.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Text */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-orange-500">
            Who we are
          </h2>
          <p className="leading-relaxed mb-6">
            We are a small team focused on building clean and modern web
            experiences. Our goal is to make digital products that are not only
            functional but also feel smooth and enjoyable to use.
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-orange-500">
            What we do
          </h2>
          <p className="leading-relaxed">
            From design to development, we focus on simplicity, performance, and
            real user experience. Every detail matters — from fast loading to
            clean UI.
          </p>
        </div>

        {/* Right Image */}
        <div className="w-full h-[350px] overflow-hidden rounded-2xl">
          <img
            src={Aboutimage}
            alt="about"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-5xl mx-auto mt-20 text-center">
        <h2 className="text-3xl font-semibold mb-4">
          Our Mission
        </h2>
        <p className=" text-lg leading-relaxed">
          To build fast, clean, and meaningful digital experiences that people
          actually enjoy using.
        </p>

        <button className="mt-8 bg-orange-500 hover:bg-orange-600 text-black px-6 py-3 rounded-full font-medium transition">
          Get in Touch
        </button>
      </div>

    </section>
  );
};

export default About;