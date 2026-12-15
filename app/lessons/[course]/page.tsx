import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { courseTitle, getCourses, getLessons } from "@/lib/lessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCourses().map((c) => ({ course: c.slug }));
}

export function generateMetadata({ params }: { params: { course: string } }): Metadata {
  return { title: `${courseTitle(params.course)} | Language Learning with Isabell` };
}

export default function CoursePage({ params }: { params: { course: string } }) {
  const lessons = getLessons(params.course);
  if (lessons.length === 0) notFound();
  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/lessons" className="text-sm text-blue-600 hover:text-blue-800">
        ← All lessons
      </Link>
      <h1 className="text-3xl font-bold mt-2 mb-6 text-blue-800">{courseTitle(params.course)}</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lessons.map((l) => (
          <Link key={l.lesson} href={`/lessons/${params.course}/${l.lesson}`}>
            <Card className="bg-white overflow-hidden hover:shadow-lg transition-shadow h-full">
              {l.slides[0] && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={l.slides[0]} alt="" loading="lazy" className="w-full aspect-video object-cover" />
              )}
              <div className="p-4">
                <h2 className="font-semibold text-blue-800">{l.title}</h2>
                {l.date && <p className="text-sm text-gray-500">{l.date}</p>}
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
