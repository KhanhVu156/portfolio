import { useState } from 'react'
import { FaGithub, FaStar, FaExternalLinkAlt } from 'react-icons/fa'
import { categories, repoImage } from '../data/projects.js'
import { useGithubRepos } from '../data/useGithubRepos.js'
import { profile } from '../data/profile.js'
import ProjectModal from './ProjectModal.jsx'

export default function Projects() {
  const { projects } = useGithubRepos()
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const visible = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))

  return (
    <section id="projects" className="bg-gray-50 py-20 transition-colors dark:bg-night">
      <div className="container-x">
        <h2 className="section-title">Projects</h2>
        <p className="-mt-4 mb-8 text-center text-gray-500 dark:text-gray-400">
          Pulled from my{' '}
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-brand hover:underline dark:text-brand-light">
            GitHub
          </a>
        </p>

        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setFilter(c.id)}
              className={`cursor-pointer rounded-full border-2 px-5 py-2 font-bold transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white ${
                filter === c.id
                  ? 'border-brand bg-brand text-white'
                  : 'border-brand text-brand dark:border-gray-100 dark:text-gray-100'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8">
          {visible.map((p) => (
            <article
              key={p.repo}
              data-aos="fade-up"
              className="flex flex-col overflow-hidden rounded-xl bg-white shadow-lg transition-transform duration-300 hover:-translate-y-1 dark:bg-night-card"
            >
              <img src={repoImage(p.repo)} alt={p.title} loading="lazy" className="aspect-[2/1] w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-black dark:text-white">{p.title}</h3>
                  {p.stars > 0 && (
                    <span className="flex items-center gap-1 text-sm text-yellow-500">
                      <FaStar /> {p.stars}
                    </span>
                  )}
                </div>
                <p className="mb-4 flex-1">{p.summary}</p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {p.technologies.slice(0, 4).map((t) => (
                    <span key={t} className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-night dark:text-gray-300">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className="btn-small" onClick={() => setSelected(p)}>
                    Details
                  </button>
                  <a href={p.url} target="_blank" rel="noreferrer" className="btn-small bg-gray-800 hover:bg-black">
                    <FaGithub /> Code
                  </a>
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="btn-small bg-emerald-600 hover:bg-emerald-700">
                      <FaExternalLinkAlt /> Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
