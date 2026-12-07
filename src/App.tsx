import { BrowserRouter, Route, Routes } from 'react-router'
import { CourseDetail } from './pages/CourseDetail.tsx'
import { Courses } from './pages/Courses.tsx'
import { Home } from './pages/Home.tsx'

function App() {
  return (
    // BrowserRouter turns routing on for everything inside it
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        {/* :id is a URL parameter: it matches /courses/1, /courses/2 and so on */}
        <Route path="/courses/:id" element={<CourseDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
