import React from "react";

export default function About() {
  return (
    <section className="min-h-screen bg-gray-900 text-white px-6 py-20">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Image */}
        <div className="flex justify-center">
          <img
            src="https://via.placeholder.com/300"
            alt="profile"
            className="rounded-2xl shadow-lg"
          />
        </div>

        {/* Content */}
        <div>
          <h2 className="text-4xl font-bold mb-6">
            About <span className="text-blue-500">Me</span>
          </h2>

          <p className="text-gray-400 leading-8 mb-6">
            I am a passionate frontend developer with experience building
            scalable and responsive web applications using React,
            Redux, and Tailwind CSS.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-800 p-4 rounded-xl">
              <h3 className="text-blue-500 text-2xl font-bold">5+</h3>
              <p>Years Experience</p>
            </div>

            <div className="bg-gray-800 p-4 rounded-xl">
              <h3 className="text-blue-500 text-2xl font-bold">20+</h3>
              <p>Projects Completed</p>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}