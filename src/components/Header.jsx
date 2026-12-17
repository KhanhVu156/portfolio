import { useState } from 'react'
import { FaSun, FaMoon } from 'react-icons/fa'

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
        <div className="flex items-center gap-2">
          <FaSun className="text-yellow-500" />
          <button
            type="button"
            role="switch"
            aria-checked={dark}
            aria-label="Toggle dark mode"
            onClick={toggle}
            className={`relative h-6 w-12 cursor-pointer rounded-full transition-colors duration-300 ${dark ? 'bg-brand' : 'bg-gray-300'}`}
          >
            <span
              className={`absolute bottom-[3px] left-[3px] h-[18px] w-[18px] rounded-full bg-white transition-transform duration-300 ${dark ? 'translate-x-6' : ''}`}
            />
          </button>
          <FaMoon className="text-gray-500 dark:text-gray-300" />
        </div>
      </div>
    </header>
  )
}
