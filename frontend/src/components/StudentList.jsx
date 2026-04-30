import { useState, useEffect } from 'react';
import axios from 'axios';
import { UserPlus, Book } from 'lucide-react';

const API_URL = 'http://localhost:5001/api';

function StudentList() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API_URL}/students`);
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) return;

    try {
      await axios.post(`${API_URL}/students`, { name, email });
      setName('');
      setEmail('');
      fetchStudents();
    } catch (error) {
      console.error('Error creating student:', error);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Student Directory</h2>
          <p className="text-muted">Manage enrolled students and their details</p>
        </div>
      </div>

      <div className="card mb-4" style={{ background: 'rgba(30, 41, 59, 0.4)' }}>
        <h3 className="mb-4">Add New Student</h3>
        <form onSubmit={handleSubmit} className="flex gap-4 items-end">
          <div className="form-group mb-0 flex-1">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="e.g., Jane Doe"
            />
          </div>
          <div className="form-group mb-0 flex-1">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              className="form-input" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="jane@example.com"
            />
          </div>
          <button type="submit" className="btn btn-primary h-full">
            <UserPlus size={20} />
            Add Student
          </button>
        </form>
      </div>

      {loading ? (
        <div className="text-center mt-4 text-muted">Loading students...</div>
      ) : (
        <div className="grid-2">
          {students.map(student => (
            <div key={student._id} className="card">
              <div className="flex items-center gap-4 mb-4">
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                  {student.name.charAt(0)}
                </div>
                <div>
                  <h3 style={{ margin: 0 }}>{student.name}</h3>
                  <p className="text-muted" style={{ fontSize: '0.875rem' }}>{student.email}</p>
                </div>
              </div>
              
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <div className="flex items-center gap-2 mb-2 text-sm text-muted">
                  <Book size={16} />
                  <span>Enrolled Courses ({student.enrolledCourses.length})</span>
                </div>
                {student.enrolledCourses.length > 0 ? (
                  <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {student.enrolledCourses.map(course => (
                      <li key={course._id} style={{ background: 'rgba(15, 23, 42, 0.5)', padding: '0.5rem', borderRadius: '6px', fontSize: '0.875rem' }}>
                        {course.title}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted" style={{ fontSize: '0.875rem', fontStyle: 'italic' }}>Not enrolled in any courses</p>
                )}
              </div>
            </div>
          ))}
          {students.length === 0 && (
            <div className="text-muted col-span-2">No students available. Add one above.</div>
          )}
        </div>
      )}
    </div>
  );
}

export default StudentList;
