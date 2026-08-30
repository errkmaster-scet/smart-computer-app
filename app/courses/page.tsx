import { courses } from "@/lib/courses";

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <a href="/" className="text-cyan-400">Home</a>
      <h1 className="text-3xl font-bold mt-4 mb-8">Courses</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {courses.map((course) => (
          <a
            key={course.slug}
            href={"/courses/" + course.slug}
            className="bg-slate-900 p-6 rounded-xl block"
          >
            <h2 className="text-xl font-semibold mb-2">{course.name}</h2>
            <p className="text-slate-400 mb-4">{course.description}</p>
            <p className="text-cyan-400 font-bold">Rs {course.price}</p>
            <p className="text-sm text-slate-500">{course.duration}</p>
          </a>
        ))}
      </div>
    </main>
  );
}