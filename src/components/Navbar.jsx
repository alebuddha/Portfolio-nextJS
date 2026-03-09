import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-green-200 text-gray-900 shadow-md">
      <h1 className="text-xl font-bold">My Portfolio</h1>
      <div className="flex space-x-6 font-medium">
        <Link href="/" className="hover:text-green-600 transition">Home</Link>
        <Link href="/about" className="hover:text-green-600 transition">About</Link>
        <Link href="/projects" className="hover:text-green-600 transition">Projects</Link>
      </div>
    </nav>
  )
}