import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus } from 'lucide-react';

const API_URL = 'http://localhost:5001/api';

function CourseList() {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get(`${API_URL}/courses`);
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description) return;

    try {
      await axios.post(`${API_URL}/courses`, { title, description });
      setTitle('');
      setDescription('');
      fetchCourses();
    } catch (error) {
      console.error('Error creating course:', error);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Available Courses</h2>
          <p className="text-muted">Browse and manage learning courses</p>
        </div>
      </div>

      <div className="card mb-4" style={{ background: 'rgba(30, 41, 59, 0.4)' }}>
        <h3 className="mb-4">Create New Course</h3>
        <form onSubmit={handleSubmit} className="flex gap-4 items-end">
          <div className="form-group mb-0 flex-1">
            <label className="form-label">Course Title</label>
            <input 
              type="text" 
              className="form-input" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              placeholder="e.g., Advanced React Patterns"
            />
          </div>
          <div className="form-group mb-0 flex-1">
            <label className="form-label">Description</label>
            <input 
              type="text" 
              className="form-input" 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              placeholder="Brief description of the course"
            />
          </div>
          <button type="submit" className="btn btn-primary h-full">
            <Plus size={20} />
            Add Course
          </button>
        </form>
      </div>

      {loading ? (
        <div className="text-center mt-4 text-muted">Loading courses...</div>
      ) : (
        <div className="grid-2">
          {courses.map(course => (
            <div key={course._id} className="card">
              <h3>{course.title}</h3>
              <p className="text-muted mt-2 mb-4">{course.description}</p>
              <div className="flex justify-between items-center text-sm text-muted">
                <span>Created {new Date(course.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
          {courses.length === 0 && (
            <div className="text-muted col-span-2">No courses available. Create one above.</div>
          )}
        </div>
      )}
    </div>
  );
}

export default CourseList;
