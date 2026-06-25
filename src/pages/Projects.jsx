import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Projects() {
  const projects = useSelector((state) => state.projects.list);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-5xl mx-auto">
        
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
          Projects
        </h1>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <div
              key={p.id}
              className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition duration-300"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                {p.title}
              </h2>

              <p className="text-gray-600 mb-5">
                {p.desc}
              </p>

              <Link
                to={`/projects/${p.id}`}
                className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Projects;