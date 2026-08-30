export default function PgdcaPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <a href="/courses" className="text-cyan-400">All Courses</a>
      <h1 className="text-4xl font-bold mt-4 mb-3">PGDCA</h1>
      <p className="text-slate-300 max-w-2xl mb-6">
        Post Graduate Diploma in Computer Applications. Advanced computer course.
      </p>
      <p className="text-2xl font-bold text-cyan-400 mb-2">Rs 8000</p>
      <p className="text-slate-400 mb-8">Duration: 12 months</p>
      <a href="/pay?course=pgdca" className="bg-cyan-500 text-black px-6 py-3 rounded-lg font-semibold">
        Enroll Now
      </a>
    </main>
  );
}