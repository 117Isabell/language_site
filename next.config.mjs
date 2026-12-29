// Lessons that moved to another course. Their old links (already sent in emails) go to the new page.
const movedLessons = [
  "2026-12-28-084041",
  "2026-12-28-084134",
  "2026-12-28-084621",
  "2026-12-29-103530",
].map((lesson) => ({ lesson, from: "general", to: "chinese-for-doctors" }));

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return movedLessons.flatMap(({ lesson, from, to }) => [
      { source: `/lessons/${from}/${lesson}`, destination: `/lessons/${to}/${lesson}`, permanent: true },
      {
        source: `/lesson-files/${from}/${lesson}/:file`,
        destination: `/lesson-files/${to}/${lesson}/:file`,
        permanent: true,
      },
    ]);
  },
};

export default nextConfig;
