import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = ({ user }) => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      if (user.role === 'user') navigate('/user-dashboard');
      else if (user.role === 'admin') navigate('/admin-dashboard');
      else if (user.role === 'owner') navigate('/owner-dashboard');
    }
  }, [user, navigate]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/courses');
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="hero-section">
        <h1>Welcome to AWKGTS&E</h1>
        <p>Ahmad Wahab Khokhar Group of Tech & Software Engineering</p>
        <p>Empowering the next generation of tech leaders</p>
      </div>
    </div>
  );
};

export default Dashboard;