import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { getCourses } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Lessons | Language Learning with Isabell",
  description: "Chinese lessons with slides and videos",
};

export default function LessonsPage() {
  const courses = getCourses();
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-blue-800">Lessons</h1>
      {courses.length === 0 && <p className="text-gray-700">New lessons are coming soon.</p>}
      <div className="grid gap-6 md:grid-cols-2">
        {courses.map((c) => (
          <Card key={c.slug} className="p-6 bg-white">
            <h2 className="text-2xl font-bold mb-2">
              <Link href={`/lessons/${c.slug}`} className="text-blue-700 hover:text-blue-900">
                {c.title}
              </Link>
            </h2>
            <p className="text-sm text-gray-600 mb-3">
              {c.lessons.length} {c.lessons.length === 1 ? "lesson" : "lessons"}
            </p>
            <ul className="space-y-1">
              {c.lessons.slice(0, 5).map((l) => (
                <li key={l.lesson}>
                  <Link
                    href={`/lessons/${c.slug}/${l.lesson}`}
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
