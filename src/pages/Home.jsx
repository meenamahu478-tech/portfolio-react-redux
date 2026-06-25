import React from "react";

function Home() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gray-950 text-white px-6">

      <h1 className="text-5xl md:text-7xl font-bold text-center">
        Hi, I'm <span className="text-blue-500">Meena</span>
      </h1>

      <p className="text-gray-400 mt-6 text-center max-w-2xl text-lg">
        Frontend Web Developer specializing in React.js, Redux,
        Tailwind CSS, and modern responsive web applications.
      </p>

      <div className="flex gap-4 mt-8">
        <button className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg transition">
          View Projects
        </button>

        <button className="border border-blue-500 hover:bg-blue-500 px-6 py-3 rounded-lg transition">
          Contact Me
        </button>
      </div>

    </section>
  );
}

export default Home;