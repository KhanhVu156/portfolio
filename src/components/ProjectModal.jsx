import { useEffect } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { categories } from '../data/projects.js'

const label = (id) => categories.find((c) => c.id === id)?.label ?? id

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="relative w-full max-w-xl animate-slide-down rounded-xl bg-white p-8 dark:bg-night-card">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-2 right-5 cursor-pointer text-3xl font-bold text-gray-400 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
        >
          &times;
        </button>
        <h2 id="modal-title" className="mb-3 pr-6 text-2xl font-bold">
          {project.title}
        </h2>
        <p className="mb-2">
          <strong>Category:</strong> {project.categories.map(label).join(', ')}
        </p>
        <p className="mb-3">{project.description}</p>
        <p className="mb-4">
          <strong>Technologies:</strong> {project.technologies.join(', ')}
        </p>
        {project.updatedAt && (
          <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
            Last updated: {new Date(project.updatedAt).toLocaleDateString()}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <a href={project.url} target="_blank" rel="noreferrer" className="btn-small bg-gray-800 hover:bg-black">
            <FaGithub /> View on GitHub
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="btn-small bg-emerald-600 hover:bg-emerald-700">
              <FaExternalLinkAlt /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
