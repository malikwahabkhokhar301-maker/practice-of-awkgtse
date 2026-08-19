import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserDashboard = ({ user }) => {
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const [coursesRes, userRes] = await Promise.all([
        axios.get('http://localhost:5000/api/courses'),
        axios.get('http://localhost:5000/api/users/profile', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setCourses(coursesRes.data);
      setEnrolledCourses(userRes.data.enrolledCourses || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `http://localhost:5000/api/users/enroll/${courseId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Successfully enrolled!');
      fetchData();
    } catch (error) {
      alert('Error enrolling: ' + error.response?.data?.error || 'Please try again');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="user-dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}</h1>
        <div className="user-info">
          <img src={user?.profileImage || '/default-avatar.png'} alt="Profile" />
          <p>Email: {user?.email}</p>
          <p>Role: {user?.role}</p>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="enrolled-section">
          <h2>My Enrolled Courses</h2>
          <div className="course-grid">
            {enrolledCourses.length > 0 ? (
              enrolledCourses.map(course => (
                <div key={course._id} className="course-card">
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <p>Duration: {course.duration}</p>
                  <p>Instructor: {course.instructor}</p>
                </div>
              ))
            ) : (
              <p>No courses enrolled yet</p>
            )}
          </div>
        </div>

        <div className="available-section">
          <h2>Available Courses</h2>
          <div className="course-grid">
            {courses.map(course => {
              const isEnrolled = enrolledCourses.some(ec => ec._id === course._id);
              return (
                <div key={course._id} className="course-card">
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <p>Duration: {course.duration}</p>
                  <p>Fee: ${course.fee}</p>
                  <p>Level: {course.level}</p>
                  {!isEnrolled ? (
                    <button onClick={() => handleEnroll(course._id)}>
                      Enroll Now
                    </button>
                  ) : (
                    <button className="enrolled-btn" disabled>Enrolled</button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;