import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout.tsx'
import { CourseDetail } from './pages/CourseDetail.tsx'
import { Contact } from './pages/Contact.tsx'
import { Courses } from './pages/Courses.tsx'
import { Home } from './pages/Home.tsx'
import { NotFound } from './pages/NotFound.tsx'
import { ThankYou } from './pages/ThankYou.tsx'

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
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          {/* * matches any URL that no route above matched */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
