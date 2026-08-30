import { getCourse } from "@/lib/courses";
import { notFound } from "next/navigation";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourse(slug);

  if (!course) notFound();

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <a href="/courses" className="text-cyan-400">All Courses</a>
      <h1 className="text-4xl font-bold mt-4 mb-3">{course.name}</h1>
      <p className="text-slate-300 max-w-2xl mb-6">{course.description}</p>
      <p className="text-2xl font-bold text-cyan-400 mb-2">Rs {course.price}</p>
      <p className="text-slate-400 mb-8">Duration: {course.duration}</p>
      <button className="bg-cyan-500 text-black px-6 py-3 rounded-lg font-semibold">
        Enroll Now
      </button>
    </main>
  );
}