export default function Home({ projects }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-5xl">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 tracking-tight">
          All Projects
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects?.map(project => (
            <div key={project.id} className="bg-white shadow-md rounded-xl p-5 border border-gray-200 hover:shadow-lg transition">
              <h2 className="text-xl font-semibold text-gray-800">{project.name}</h2>
              <p className="text-gray-500 text-sm">{project.client || "Personal Project"}</p>
              {/* da finire */}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
