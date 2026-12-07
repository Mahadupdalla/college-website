import { BrowserRouter, Route, Routes } from 'react-router'
import { Courses } from './pages/Courses.tsx'
import { Home } from './pages/Home.tsx'

function App() {
  return (
    // BrowserRouter turns routing on for everything inside it
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
