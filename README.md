# College Website

A small college website in React (Vite, TypeScript) with **React Router v7**:
home, courses, a page per course and a contact page, for the Delhi College
"React Router" build.

| Courses page | One course (`/courses/3`) |
|---|---|
| ![The courses page](screenshot-courses.png) | ![A single course page](screenshot-course.png) |

## How to run it

You need [Node.js](https://nodejs.org) 20 or newer.

```
git clone https://github.com/Mahadupdalla/college-website.git
cd college-website
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

## The routes

All routes are set up in [`src/App.tsx`](src/App.tsx).

| Route | Component | What it shows |
|---|---|---|
| `/` | `Home` | A welcome message and a link to the courses |
| `/courses` | `Courses` | All 6 courses as cards, with a search box |
| `/courses?q=mark` | `Courses` | The same page, filtered by the search text in the URL |
| `/courses/:id` | `CourseDetail` | One course from the array: title, description, duration and fee |
| `/contact` | `Contact` | A contact form |
| `/thank-you` | `ThankYou` | A thank you message, shown after the form is sent |
| `*` (anything else) | `NotFound` | A 404 page with a link back home |

Every route is a child of one layout route, so they all share the navigation bar:

```
BrowserRouter
└── Routes
    └── Route element={<Layout />}      navigation bar + <Outlet /> + footer
        ├── /               Home
        ├── /courses        Courses
        ├── /courses/:id    CourseDetail
        ├── /contact        Contact
        ├── /thank-you      ThankYou
        └── *               NotFound
```

## Where each requirement is in the code

- **Dynamic route:** `CourseDetail.tsx` reads the id with `useParams()` and finds the
  course with `COURSES.find((item) => item.id === Number(id))`. URL parameters
  are strings, so `Number(id)` is needed. An id that is not in the array, such
  as `/courses/99`, shows "Course not found".
- **Shared layout:** `Layout.tsx` has the navigation bar and `<Outlet />`, where the matching page is shown.
- **Active link:** `NavLink` adds the class `active` by itself, and `index.css` styles
  `.site-nav a.active` in gold. The Home link uses `end`, so it is not active on every page.
- **404 page:** `<Route path="*" element={<NotFound />} />`.
- **`useNavigate`:** `Contact.tsx` checks the form, then calls
  `navigate('/thank-you', { state: { name } })`. The Thank you page greets the person by name.
  There is no server in this project, so the message is not sent anywhere.
- **Optional, `useSearchParams`:** the search text on the courses page is kept in the
  URL (`/courses?q=mark`) and not in `useState`, so a search survives a refresh and can be shared.
- **Optional, deploy:** `public/_redirects` (Netlify) and `vercel.json` (Vercel) tell the
  server to send `index.html` for every path, so refreshing `/courses/3` works.
  **The site has not been deployed yet**; these files make it ready to deploy.

## `<Link>` and `<a href>`: the difference

*This is the AI's answer to "explain the difference between `<Link>` and `<a href>`".*

Both show a link and both change the address in the browser.

- `<a href="/courses">` asks the server for a new page. The browser throws the
  current page away, downloads the HTML and JavaScript again, and React starts
  from nothing. Any state in memory is lost.
- `<Link to="/courses">` changes the URL without asking the server. React Router
  sees the new URL and swaps the component inside `<Outlet />`. The navigation
  bar stays where it is and nothing is downloaded again.

**How it was tested:** in a browser test, clicking the `Courses` link in the
navigation bar changed the URL to `/courses` and showed the 6 courses with **no
page load event**. Refreshing the page did fire one. You can see the same thing
in the Network tab of the developer tools: clicking a `<Link>` adds no new
`document` request.

## AI tool and prompts

**Tool:** Claude (by Anthropic). It wrote the code one step at a time, ran
`npm run build` after each step, tested every route in a browser, and made the
Git commits (each one carries a `Co-Authored-By: Claude` line).

**Main prompt:** the project brief, given to the AI as the task:

> Build a small React college website with React Router v7 (the react-router package): home, courses, a page per course, and a contact page. At least 4 routes, including a dynamic route /courses/:id that shows the right course from an array. A shared layout with a navigation bar using NavLink (active link highlighted) and `<Outlet />`. A 404 page for unknown URLs, and a contact form that uses useNavigate to go to a "Thank you" page after submit. Optional: a search box on the courses page that keeps the search in the URL (useSearchParams), and make sure refreshing /courses/3 still works when deployed.

**Question from the brief:**

> Explain the difference between `<Link>` and `<a href>`.

The answer is in the section above.

**How the AI built it, one commit per step:**

1. Set up the Vite `react-ts` project.
2. Installed React Router and added the Home and Courses routes.
3. The dynamic route `/courses/:id`.
4. The shared `Layout` with `NavLink` and `<Outlet />`.
5. The contact form and the Thank you page, with `useNavigate`.
6. The 404 page.
7. The course search with `useSearchParams`.
8. Styling, with the active link highlighted.
9. Rewrite rules for Netlify and Vercel.
10. Pinned `react-router` to v7 (below).

**One thing the AI got wrong and how it was fixed:** the brief says React
Router **v7**, but the AI ran `npm install react-router` with no version, and npm
installed the newest one, **v8**. The second commit's message says "v7" although
`package.json` said `^8.5.3`. It was caught by reading `package.json` after the
install, and fixed with `npm install react-router@7` in its own commit. The
lesson: when a version matters, put it in the install command and check
`package.json`.
