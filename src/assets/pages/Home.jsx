import axios from 'axios'
import { useState, useEffect } from 'react'
import ProjectCard from '../components/ProjectCard'

export default function Home() {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/projects")
      .then(response => {
        const { data } = response.data
        setProjects(data)
      })
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-5xl">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 tracking-tight">
          All Projects
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project}/>
          ))}
        </div>
      </div>
    </div>
  )
}
