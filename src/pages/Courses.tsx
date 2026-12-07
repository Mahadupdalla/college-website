import { Link } from 'react-router'
import { COURSES } from '../courses.ts'

export function Courses() {
  return (
    <section>
      <h1>Courses</h1>
      <ul className="course-list">
        {COURSES.map((course) => (
          <li key={course.id} className="course-card">
            <span className="course-category">{course.category}</span>
            <h2>{course.title}</h2>
            <p>{course.durationMonths} months</p>
            {/* Each card links to its own page, for example /courses/3 */}
            <Link to={`/courses/${course.id}`}>View course</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
