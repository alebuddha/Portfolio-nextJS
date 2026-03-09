export default function Footer() {
  return (
    <footer className="bg-green-300 text-gray-800 text-center py-4 mt-auto border-t border-green-100">
      <p className="mb-1 text-sm">© 2026 My Portfolio. Built with Next.js 16 + Tailwind CSS.</p>
      <p className="text-sm space-x-3">
        <a
          href="https://github.com/alebuddha"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-700 transition"
        >
          GitHub
        </a>
        <span>|</span>
        <a
          href="https://www.linkedin.com/in/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-700 transition"
        >
          LinkedIn
        </a>
      </p>
    </footer>
  )
}