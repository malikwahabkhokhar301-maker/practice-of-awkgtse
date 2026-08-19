import React, { useEffect, useState } from 'react';
import axios from 'axios';

const OwnerDashboard = ({ user }) => {
  const [ownerData, setOwnerData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOwnerData();
  }, []);

  const fetchOwnerData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/owners');
      if (response.data.length > 0) {
        setOwnerData(response.data[0]);
      }
    } catch (error) {
      console.error('Error fetching owner data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="owner-dashboard">
      <div className="dashboard-header">
        <h1>Owner Dashboard</h1>
        <p>Welcome, {user?.name}</p>
      </div>

      {ownerData ? (
        <div className="owner-profile">
          <div className="profile-header">
            <img src={ownerData.image} alt={ownerData.name} className="owner-image" />
            <div className="owner-info">
              <h2>{ownerData.name}</h2>
              <h3>{ownerData.title}</h3>
              <p>{ownerData.bio}</p>
              <div className="owner-contact">
                <p>📧 {ownerData.email}</p>
                <p>📱 {ownerData.phone}</p>
              </div>
            </div>
          </div>

          {ownerData.socialLinks && (
            <div className="social-links">
              <h3>Social Links</h3>
              <div className="social-icons">
                {ownerData.socialLinks.facebook && (
                  <a href={ownerData.socialLinks.facebook} target="_blank" rel="noopener noreferrer">
                    Facebook
                  </a>
                )}
                {ownerData.socialLinks.twitter && (
                  <a href={ownerData.socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                    Twitter
                  </a>
                )}
                {ownerData.socialLinks.linkedin && (
                  <a href={ownerData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                )}
                {ownerData.socialLinks.instagram && (
                  <a href={ownerData.socialLinks.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                )}
              </div>
            </div>
          )}

          {ownerData.achievements && ownerData.achievements.length > 0 && (
            <div className="achievements">
              <h3>Achievements</h3>
              <ul>
                {ownerData.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="owner-stats">
            <div className="stat-card">
              <h4>Institute Founded</h4>
              <p>2023</p>
            </div>
            <div className="stat-card">
              <h4>Mission</h4>
              <p>Empowering tech leaders</p>
            </div>
          </div>
        </div>
      ) : (
        <p>No owner information available. Please contact admin.</p>
      )}
    </div>
  );
};

export default OwnerDashboard;