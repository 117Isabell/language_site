# Chinese Language Tutor Website

This project is a website for a Chinese language tutor, built using Next.js and React. It showcases the tutor's services, provides a blog section, and offers a contact form for potential students.

## Features

- Responsive design with a sticky header
- Services section highlighting group and individual classes
- Blog section for language learning tips and cultural insights
- Contact form for inquiries
- Built with modern web technologies including Next.js, React, and Tailwind CSS

## Getting Started

To run this project locally, follow these steps:

1. Clone the repository:

   ```bash
   git clone git@github.com:117Isabell/language_site.git
   ```

2. Navigate to the project directory:

   ```bash
   cd chinese-language-tutor
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to view the website.

## Technologies Used

- [Next.js](https://nextjs.org/) - React framework for production
- [React](https://reactjs.org/) - JavaScript library for building user interfaces
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Shadcn UI](https://ui.shadcn.com/) - UI component library

## Deployment

The website is deployed and can be accessed at: [https://languagelearningwithisabell.vercel.app/](https://languagelearningwithisabell.vercel.app/)

## Lesson pages

`/lessons/<course>/<lesson>` pages are made from data, not code. The batch flow in
[automate-yt-video](https://github.com/117Isabell/automate-yt-video) commits one file per lesson to
`content/lessons/<course>/<lesson>.json` (title, date, YouTube id, word list) and the slide pictures and deck to
`public/lesson-files/<course>/<lesson>/`. Vercel rebuilds on that push, and the lesson, its course page and `/lessons`
appear. To take a lesson down, delete those two paths.

To move a lesson to another course, move those two paths, change the course in the JSON (`course`, `slides`, `deck`), and
add the lesson to `movedLessons` in `next.config.mjs` so its old link still works.

## Secrets

The contact form reads `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_FROM` and `EMAIL_TO`. Set them in
Vercel (**Settings → Environment Variables**) and, for local runs, in a `.env` file that is never committed.
