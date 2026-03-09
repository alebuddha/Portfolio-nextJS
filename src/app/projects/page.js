export default function ProjectsPage() {
  const projects = [
    { id: 1, name: 'Portfolio Site', desc: 'Built with Next.js 16 + Tailwind CSS' },
    { id: 2, name: 'Mini Blog', desc: 'Static + dynamic pages using App Router' },
  ]

  return (
    <div className="mt-16 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center text-green-700">My Projects</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map(p => (
          <div key={p.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition bg-white">
            <h2 className="text-xl font-semibold mb-2 text-green-700">{p.name}</h2>
            <p className="text-gray-700">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}