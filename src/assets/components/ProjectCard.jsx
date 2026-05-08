export default function ProjectCard({ project }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 border border-gray-200 hover:shadow-lg transition">
      <h2 className="text-xl font-semibold text-gray-800">{project.name}</h2>
      <p className="text-gray-500 text-sm">{project.client || "Personal Project"}</p>
      <p className="text-gray-600 text-sm mt-2">Start: {project.start_year}</p>
      <p className="text-gray-600 text-sm">End: {project.end_year || "—"}</p>
      <span className={`inline-block mt-3 px-3 py-1 text-xs font-medium rounded-full ${project.completed ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
        {project.completed ? "Completed" : "In progress"}
      </span>
    </div>
  )
}
