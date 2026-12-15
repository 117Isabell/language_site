import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { SlideViewer } from "@/components/slide-viewer";
import { courseTitle, getCourses, getLesson } from "@/lib/lessons";

type Params = { course: string; lesson: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getCourses().flatMap((c) => c.lessons.map((l) => ({ course: c.slug, lesson: l.lesson })));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const lesson = getLesson(params.course, params.lesson);
  return {
    title: lesson ? `${lesson.title} | Language Learning with Isabell` : "Lesson",
    openGraph: lesson?.slides[0] ? { images: [lesson.slides[0]] } : undefined,
  };
}

export default function LessonPage({ params }: { params: Params }) {
  const lesson = getLesson(params.course, params.lesson);
  if (!lesson) notFound();
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Link href={`/lessons/${params.course}`} className="text-sm text-blue-600 hover:text-blue-800">
        ← {courseTitle(params.course)}
      </Link>
      <h1 className="text-3xl font-bold mt-2 text-blue-800">{lesson.title}</h1>
      {lesson.date && <p className="text-sm text-gray-500 mb-6">{lesson.date}</p>}

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-3 text-blue-800">Slides</h2>
        <SlideViewer slides={lesson.slides} title={lesson.title} />
        {lesson.deck && (
          <a href={lesson.deck} download className="inline-block mt-2 text-blue-600 hover:text-blue-800 underline">
            Download the slides (PowerPoint)
          </a>
        )}
      </section>

      {lesson.youtubeId && (
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3 text-blue-800">Video</h2>
          <div className="aspect-video rounded-xl overflow-hidden shadow bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${lesson.youtubeId}`}
              title={lesson.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {lesson.words.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-3 text-blue-800">Words</h2>
          <Card className="bg-white overflow-x-auto">
            <table className="w-full text-left">
              <tbody>
                {lesson.words.map((w, i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="p-3 text-2xl">{w.char}</td>
                    <td className="p-3 text-gray-700">{w.pinyin}</td>
                    <td className="p-3 text-gray-700">{w.ko}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>
      )}
    </div>
  );
}
