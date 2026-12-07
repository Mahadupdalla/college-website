import { Link, useParams } from 'react-router'
import { COURSES } from '../courses.ts'

export function CourseDetail() {
  // Reads the :id part of the URL. For /courses/3, id is the string "3".
  const { id } = useParams()

  // URL parameters are always strings, so turn it into a number before comparing
  const course = COURSES.find((item) => item.id === Number(id))

  // The URL can hold an id that is not in the array, for example /courses/99
  if (course === undefined) {
    return (
      <section>
        <h1>Course not found</h1>
        <p>There is no course with the id "{id}".</p>
        <Link to="/courses">Back to all courses</Link>
      </section>
    )
  }

  return (
    <section>
      <Link to="/courses">Back to all courses</Link>
      <span className="course-category">{course.category}</span>
      <h1>{course.title}</h1>
      <p className="lead">{course.description}</p>
      <dl className="facts">
        <div>
          <dt>Duration</dt>
          <dd>{course.durationMonths} months</dd>
        </div>
        <div>
          <dt>Fee</dt>
          <dd>KES {course.feeKes.toLocaleString('en-KE')}</dd>
        </div>
      </dl>
    </section>
  )
}
