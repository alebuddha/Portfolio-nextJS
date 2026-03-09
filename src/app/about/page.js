import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="text-center mt-16 max-w-xl mx-auto">
      <Image
        src="/profile.jpg"
        alt="Profile"
        width={200}
        height={200}
        className="rounded-full mx-auto shadow-md"
      />
      <h2 className="text-3xl font-bold mt-6 text-green-700">About Me</h2>
      <p className="text-gray-700 mt-4 leading-relaxed">
        Hi! I'm learning Next.js 16 and Tailwind CSS. This portfolio demonstrates my projects and skills.  
        I enjoy building clean, modern websites that are fast and visually appealing.
      </p>
    </div>
  )
}