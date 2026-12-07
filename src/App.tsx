import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout.tsx'
import { CourseDetail } from './pages/CourseDetail.tsx'
import { Courses } from './pages/Courses.tsx'
import { Home } from './pages/Home.tsx'

function App() {
  return (
    // BrowserRouter turns routing on for everything inside it
    <BrowserRouter>
      <Routes>
        {/* Nested routes: every page below is shown inside Layout's <Outlet /> */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          {/* :id is a URL parameter: it matches /courses/1, /courses/2 and so on */}
          <Route path="/courses/:id" element={<CourseDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
