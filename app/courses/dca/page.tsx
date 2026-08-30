export default function DcaPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <a href="/courses" className="text-cyan-400">All Courses</a>
      <h1 className="text-4xl font-bold mt-4 mb-3">DCA</h1>
      <p className="text-slate-300 max-w-2xl mb-6">
        Diploma in Computer Applications. Basic computer, MS Office, Internet aur typing.
      </p>
      <p className="text-2xl font-bold text-cyan-400 mb-2">Rs 2500</p>
      <p className="text-slate-400 mb-8">Duration: 6 months</p>
      <a href="/pay?course=dca" className="bg-cyan-500 text-black px-6 py-3 rounded-lg font-semibold">
        Enroll Now
      </a>
    </main>
  );
}