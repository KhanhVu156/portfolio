import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="bg-gray-800 py-6 text-center text-white dark:bg-black">
      <div className="container-x">
        <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
