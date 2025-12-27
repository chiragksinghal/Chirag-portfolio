export default function Home() {
  return (
    <main className="min-h-screen px-6 py-16 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold tracking-tight">Chirag K. Singhal</h1>
      <p className="mt-4 text-lg text-gray-600">
        CS + Economics @ Western University. News Editor at The Western Gazette.
        I build data-driven stories and product-style tools.
      </p>

      <div className="mt-10 grid gap-4">
        <a className="p-5 rounded-2xl border hover:shadow-sm transition" href="#work">
          <div className="font-semibold">Featured work</div>
          <div className="text-gray-600 mt-1">Gazette • Incedo • Ivey • Projects</div>
        </a>

        <a className="p-5 rounded-2xl border hover:shadow-sm transition" href="#writing">
          <div className="font-semibold">Writing</div>
          <div className="text-gray-600 mt-1">Selected reporting and features</div>
        </a>

        <a className="p-5 rounded-2xl border hover:shadow-sm transition" href="#contact">
          <div className="font-semibold">Contact</div>
          <div className="text-gray-600 mt-1">Email • LinkedIn • Resume</div>
        </a>
      </div>

      <section id="work" className="mt-16">
        <h2 className="text-2xl font-semibold">Featured work</h2>
        <ul className="mt-4 space-y-2 text-gray-700">
          <li>📰 The Western Gazette — News Editor / reporting</li>
          <li>💼 Incedo — Wealth management product work</li>
          <li>📊 Ivey Business School — research assistant work</li>
          <li>🛠️ Projects — data + software portfolio</li>
        </ul>
      </section>

      <section id="writing" className="mt-16">
        <h2 className="text-2xl font-semibold">Writing</h2>
        <p className="mt-3 text-gray-700">
          I publish reporting and features focused on campus, policy, and data.
        </p>
      </section>

      <section id="contact" className="mt-16">
        <h2 className="text-2xl font-semibold">Contact</h2>
        <p className="mt-3 text-gray-700">
          Email: yourname@email.com • LinkedIn: linkedin.com/in/yourhandle
        </p>
      </section>
    </main>
  );
}
