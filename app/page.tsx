export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold tracking-tight">Samsam Dirie</h1>
      <p className="text-lg text-gray-600 leading-relaxed">
        Welcome to my corner of the internet. I build things and think about
        software.
      </p>
      <div className="flex gap-4 pt-2">
        <a
          href="/bio"
          className="inline-block px-5 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          About me
        </a>
        <a
          href="/contact"
          className="inline-block px-5 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          Get in touch
        </a>
      </div>
    </div>
  );
}
