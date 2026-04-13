import React from "react";
import BlogImageOne from '../assets/Images/BlogImageOne.webp'
import BlogImageTwo from '../assets/Images/BlogImageTwo.webp'
import BlogImageThree from '../assets/Images/BlogImageThree.webp'

const posts = [
  {
    id: 1,
    title: "Designing Simple User Experiences",
    desc: "How minimal design can improve usability and create better products.",
    image: BlogImageOne,
    date: "April 10, 2026",
  },
  {
    id: 2,
    title: "Why Performance Matters",
    desc: "Fast websites are not optional anymore. Learn how speed impacts users.",
    image: BlogImageTwo,
    date: "April 8, 2026",
  },
  {
    id: 3,
    title: "Building with React & Tailwind",
    desc: "A modern workflow for creating clean and scalable UI.",
    image: BlogImageThree,
    date: "April 5, 2026",
  },
];

const Blog = () => {
  return (
    <section className="bg-white text-black py-20 px-6 md:px-16 cursor-pointer">
      
      {/* Heading */}
      <div className="max-w-5xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Our Blog
        </h1>
        <p className="text-black text-lg">
          Thoughts, ideas, and insights about design and development.
        </p>
      </div>

      {/* Blog Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white shadow rounded-2xl overflow-hidden group hover:scale-105 transition duration-300"
          >
            {/* Image */}
            <div className="h-52 overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                loading="lazy"
              />
            </div>

            {/* Content */}
            <div className="p-5">
              <p className="text-sm  mb-2">{post.date}</p>

              <h2 className="text-xl font-semibold mb-3 group-hover:text-orange-500 transition">
                {post.title}
              </h2>

              <p className=" text-sm leading-relaxed">
                {post.desc}
              </p>

              <button className="mt-4 text-orange-500 text-sm font-medium hover:underline">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Blog;
