export default function Bio() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Bio</h1>
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p>
          Hi, I&apos;m Samsam — a software engineer passionate about building
          products that are fast, reliable, and useful.
        </p>
        <p>
          I work across the stack, with a focus on web development. I care about
          clean code, good UX, and shipping things that matter.
        </p>
        <p>
          Outside of work you&apos;ll find me reading, running, or exploring new
          ideas.
        </p>
      </div>
      <div className="pt-2">
        <a
          href="/contact"
          className="text-sm font-medium underline underline-offset-4 hover:text-gray-600 transition-colors"
        >
          Reach out →
        </a>
      </div>
    </div>
  );
}
