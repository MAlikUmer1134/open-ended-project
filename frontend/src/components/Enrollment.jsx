import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link2 } from 'lucide-react';

const API_URL = 'http://localhost:5001/api';

function Enrollment() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [studentsRes, coursesRes] = await Promise.all([
        axios.get(`${API_URL}/students`),
        axios.get(`${API_URL}/courses`)
      ]);
      setStudents(studentsRes.data);
      setCourses(coursesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleEnroll = async (e) => {
    e.preventDefault();
    if (!selectedStudent || !selectedCourse) return;

    try {
      await axios.post(`${API_URL}/students/${selectedStudent}/enroll`, {
        courseId: selectedCourse
      });
      setStatusMessage({ type: 'success', text: 'Student successfully enrolled in course!' });
      // Reset selections
      setSelectedStudent('');
      setSelectedCourse('');
    } catch (error) {
      setStatusMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Error enrolling student' 
      });
    }

    setTimeout(() => {
      setStatusMessage(null);
    }, 4000);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="page-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
        <div>
          <h2>Enrollment Management</h2>
          <p className="text-muted">Assign students to their learning tracks</p>
        </div>
      </div>

      <div className="card">
        {statusMessage && (
          <div style={{ 
            padding: '1rem', 
            borderRadius: '8px', 
            marginBottom: '1.5rem',
            background: statusMessage.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            color: statusMessage.type === 'success' ? '#10B981' : '#EF4444',
            border: `1px solid ${statusMessage.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`
          }}>
            {statusMessage.text}
          </div>
        )}

        <form onSubmit={handleEnroll}>
          <div className="form-group">
            <label className="form-label">Select Student</label>
            <select 
              className="form-select" 
              value={selectedStudent} 
              onChange={(e) => setSelectedStudent(e.target.value)}
            >
              <option value="">-- Choose a student --</option>
              {students.map(student => (
                <option key={student._id} value={student._id}>
                  {student.name} ({student.email})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Select Course</label>
            <select 
              className="form-select" 
              value={selectedCourse} 
              onChange={(e) => setSelectedCourse(e.target.value)}
            >
              <option value="">-- Choose a course --</option>
              {courses.map(course => (
                <option key={course._id} value={course._id}>
                  {course.title}
                </option>
              ))}
            </select>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '1rem' }}
            disabled={!selectedStudent || !selectedCourse}
          >
            <Link2 size={20} />
            Enroll Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default Enrollment;
