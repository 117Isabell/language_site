import fs from "fs";
import path from "path";

// Lesson pages are data: the automate-yt-video batch flow commits one JSON file per lesson to
// content/lessons/<course>/<lesson>.json and its slide pictures to public/lesson-files/<course>/<lesson>/.
// These helpers read them at build time, so every lesson page is a static page.

export type LessonWord = { char: string; pinyin: string; ko: string };

export type Lesson = {
  id: string;
  course: string;
  lesson: string;
  title: string;
  date: string;
  youtubeId: string;
  slides: string[];
  deck?: string;
  words: LessonWord[];
};

export type Course = { slug: string; title: string; lessons: Lesson[] };

const ROOT = path.join(process.cwd(), "content", "lessons");

function isDir(p: string) {
  return fs.existsSync(p) && fs.statSync(p).isDirectory();
}

export function courseTitle(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function getLessons(course: string): Lesson[] {
  const dir = path.join(ROOT, course);
  if (!isDir(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as Lesson)
    .sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id)); // newest first
}

export function getCourses(): Course[] {
  if (!isDir(ROOT)) return [];
  return fs
    .readdirSync(ROOT)
    .filter((d) => isDir(path.join(ROOT, d)))
    .map((slug) => ({ slug, title: courseTitle(slug), lessons: getLessons(slug) }))
    .filter((c) => c.lessons.length > 0)
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getLesson(course: string, lesson: string): Lesson | undefined {
  return getLessons(course).find((l) => l.lesson === lesson);
}
