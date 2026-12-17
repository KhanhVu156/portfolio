import { profile } from '../data/profile.js'

export default function About() {
  return (
    <section id="about" className="bg-white py-20 transition-colors dark:bg-night-card">
      <div className="container-x" data-aos="fade-up">
        <h2 className="section-title">About Me</h2>
        <div className="flex flex-col gap-8 md:flex-row">
          <div className="space-y-4 md:flex-[2]">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="rounded-xl bg-gray-100 p-6 md:flex-1 dark:bg-night">
            <h3 className="mb-3 text-xl font-semibold">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((s) => (
                <span key={s} className="rounded-full bg-brand px-3 py-1 text-sm text-white">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
