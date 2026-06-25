import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function ProjectDetails() {
  const { id } = useParams();

  const project = useSelector((state) =>
    state.projects.list.find((p) => p.id === id)
  );

  if (!project) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black text-white">
        <h1 className="text-4xl text-red-500">
          Project Not Found
        </h1>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-950 text-white px-6 py-20">

      <div className="max-w-4xl mx-auto bg-gray-900 p-10 rounded-2xl">

        <h1 className="text-5xl font-bold text-blue-500 mb-6">
          {project.title}
        </h1>

        <p className="text-gray-400 text-lg leading-8">
          {project.desc}
        </p>

      </div>

    </section>
  );
}

export default ProjectDetails;