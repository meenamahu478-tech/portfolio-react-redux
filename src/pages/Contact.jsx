import React from "react";

function Contact() {
  return (
    <section className="min-h-screen bg-gray-950 text-white flex justify-center items-center px-6">

      <div className="w-full max-w-xl bg-gray-900 p-8 rounded-2xl shadow-lg">

        <h2 className="text-4xl font-bold mb-6 text-center">
          Contact Me
        </h2>

        <form className="space-y-5">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 bg-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 bg-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            rows="5"
            placeholder="Your Message..."
            className="w-full p-4 bg-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            className="w-full bg-blue-500 hover:bg-blue-600 p-4 rounded-lg transition"
          >
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;