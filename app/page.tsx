export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
        <h1 className="text-lg font-bold">Smart Computer Educational Trust</h1>
        <nav className="flex gap-4 text-sm">
          <a href="/courses">Courses</a>
          <a href="#earn">Referral</a>
          <a href="/login">Login</a>
        </nav>
      </header>

      <section className="px-6 py-16 text-center">
        <p className="text-cyan-400 mb-3">Online Learning with Earning</p>
        <h2 className="text-4xl font-bold mb-4">Digital Skills, PGDCA, DCA</h2>
        <p className="text-slate-300 max-w-2xl mx-auto mb-8">
          Computer courses online padho, certificate lo, aur referral se earn karo.
        </p>
        <a href="/courses" className="bg-cyan-500 text-black px-6 py-3 rounded-lg font-semibold">
          Courses Dekho
        </a>
      </section>

      <section className="px-6 py-12 grid md:grid-cols-3 gap-6">
        <a href="/courses/dca" className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-2">DCA</h3>
          <p className="text-slate-400 mb-4">Video lessons, quizzes aur certificate.</p>
          <span className="text-cyan-400">Details</span>
        </a>

        <a href="/courses/pgdca" className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-2">PGDCA</h3>
          <p className="text-slate-400 mb-4">Video lessons, quizzes aur certificate.</p>
          <span className="text-cyan-400">Details</span>
        </a>

        <a href="/courses/digital-skills" className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-2">Digital Skills</h3>
          <p className="text-slate-400 mb-4">Video lessons, quizzes aur certificate.</p>
          <span className="text-cyan-400">Details</span>
        </a>
      </section>

      <section id="earn" className="px-6 py-12 text-center">
        <h3 className="text-2xl font-bold mb-3">Referral se Earn Karo</h3>
        <p className="text-slate-300 mb-6">
          Apna link share karo. Jab koi course kharide, aapko commission milegi.
        </p>
        <a href="/register" className="text-cyan-400">Register / Login</a>
      </section>
    </main>
  );
}