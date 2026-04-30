import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { BookOpen, Users, GraduationCap } from 'lucide-react';
import CourseList from './components/CourseList';
import StudentList from './components/StudentList';
import Enrollment from './components/Enrollment';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="navbar">
          <div className="nav-brand">
            <GraduationCap size={32} color="#4F46E5" />
            LearnHub
          </div>
          <div className="nav-links">
            <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <div className="flex items-center gap-2">
                <BookOpen size={18} />
                Courses
              </div>
            </NavLink>
            <NavLink to="/students" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <div className="flex items-center gap-2">
                <Users size={18} />
                Students
              </div>
            </NavLink>
            <NavLink to="/enroll" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <div className="flex items-center gap-2">
                <GraduationCap size={18} />
                Enrollment
              </div>
            </NavLink>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<CourseList />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/enroll" element={<Enrollment />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
