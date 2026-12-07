import { Link, useSearchParams } from 'react-router'
import { COURSES } from '../courses.ts'

export function Courses() {
  // The search text lives in the URL (/courses?q=cyber), not in useState.
  // That means a search can be bookmarked, shared, and survives a refresh.
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  const term = query.trim().toLowerCase()
  const visible = COURSES.filter((course) => course.title.toLowerCase().includes(term))

  function handleSearch(text: string) {
    // An empty search removes ?q= from the URL instead of leaving "?q="
    setSearchParams(text === '' ? {} : { q: text }, { replace: true })
  }

  return (
    <section>
      <h1>Courses</h1>

      <label className="search">
        Search courses
        <input
          type="search"
          placeholder="e.g. marketing"
          value={query}
          onChange={(event) => handleSearch(event.target.value)}
        />
      </label>

      {visible.length === 0 ? (
        <p className="empty-message">No courses match "{query}".</p>
      ) : (
        <ul className="course-list">
          {visible.map((course) => (
            <li key={course.id} className="course-card">
              <span className="course-category">{course.category}</span>
              <h2>{course.title}</h2>
              <p>{course.durationMonths} months</p>
              {/* Each card links to its own page, for example /courses/3 */}
              <Link to={`/courses/${course.id}`}>View course</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
