import { profile } from '../data/profile.js'

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-brand to-brand-light py-24 text-center text-white">
      <div className="container-x" data-aos="fade-up">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">
          Hello, I'm <span className="rounded-xl bg-white/20 px-2 py-1">{profile.name}</span>
        </h1>
        <p className="mb-8 text-lg md:text-xl">{profile.tagline}</p>
        <a href="#projects" className="btn">
          View My Work
        </a>
      </div>
    </section>
  )
}
