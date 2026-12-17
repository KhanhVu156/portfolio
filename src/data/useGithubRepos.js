import { useEffect, useState } from 'react'
import { GITHUB_USER } from './profile.js'
import { projects as curated } from './projects.js'

const LANG_CATEGORY = { C: 'embedded', 'C++': 'algorithms', HTML: 'web', JavaScript: 'web', TypeScript: 'web', CSS: 'web' }
const prettify = (name) => name.replace(/[_-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

/**
 * Lấy danh sách repo public từ GitHub API rồi gộp với dữ liệu tự viết:
 * - cập nhật số sao, ngôn ngữ chính, ngày cập nhật cho các dự án đã có
 * - tự thêm repo mới (không phải fork, không phải repo portfolio này)
 * Nếu API lỗi / bị giới hạn thì dùng dữ liệu tĩnh.
 */
export function useGithubRepos() {
  const [projects, setProjects] = useState(curated)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((repos) => {
        const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]))
        const merged = curated.map((p) => {
          const r = byName.get(p.repo.toLowerCase())
          return r ? { ...p, stars: r.stargazers_count, language: r.language, updatedAt: r.pushed_at } : p
        })
        const known = new Set(curated.map((p) => p.repo.toLowerCase()))
        const extra = repos
          .filter((r) => !r.fork && !known.has(r.name.toLowerCase()) && r.name.toLowerCase() !== 'portfolio')
          .map((r) => ({
            repo: r.name,
            title: prettify(r.name),
            summary: r.description || `${r.language ?? 'Code'} project on GitHub.`,
            description: r.description || 'See the repository on GitHub for details.',
            technologies: r.language ? [r.language] : [],
            categories: [LANG_CATEGORY[r.language] ?? 'web'],
            url: r.html_url,
            demo: r.homepage || undefined,
            stars: r.stargazers_count,
            language: r.language,
            updatedAt: r.pushed_at,
          }))
        setProjects([...merged, ...extra])
        setStatus('live')
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setStatus('static')
      })
    return () => ctrl.abort()
  }, [])

  return { projects, status }
}
