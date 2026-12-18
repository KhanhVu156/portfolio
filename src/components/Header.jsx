import { useState } from 'react'
import { LuSun, LuMoon } from 'react-icons/lu'

const links = ['home', 'about', 'projects', 'contact']

export default function Header() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('darkmode', next ? 'enabled' : 'disabled')
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md transition-colors dark:bg-night-card">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-4 md:flex-row">
        <a href="#home">
          <img
            src="./avatar.jpg"
            alt="Avatar"
            className="h-15 w-15 rounded-full border-3 border-brand object-cover"
          />
        </a>
        <nav>
          <ul className="flex flex-wrap justify-center gap-6">
            {links.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="font-medium capitalize text-gray-800 transition-colors hover:text-brand dark:text-gray-100 dark:hover:text-brand-light"
                >
                  {id}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={dark ? 'Light mode' : 'Dark mode'}
          onClick={toggle}
          className="relative flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-gray-200 text-gray-700 transition-colors duration-300 hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-gray-700 dark:text-gray-200 dark:hover:border-brand-light dark:hover:text-brand-light"
        >
          <LuSun
            className={`absolute h-5 w-5 transition-all duration-500 ${dark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}
          />
          <LuMoon
            className={`absolute h-5 w-5 transition-all duration-500 ${dark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`}
          />
        </button>
      </div>
    </header>
  )
}
