import React from 'react';
import './Dashboard.css';

const Dashboard = ({ currentSection, onSectionChange }) => {
  const sections = [
    { id: 'sectionA', name: 'Section A', icon: '📘', color: '#3498db' },
    { id: 'sectionB', name: 'Section B', icon: '📗', color: '#2ecc71' },
    { id: 'sectionC', name: 'Section C', icon: '📙', color: '#f39c12' }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-content">
        <div className="dashboard-header">
          <div className="dashboard-logo">
            <span className="logo-icon">🎓</span>
            <h2>College Timetable System</h2>
          </div>
          <div className="dashboard-subtitle">
            Select Your Section to View Schedule
          </div>
        </div>

        <div className="section-selector">
          {sections.map(section => (
            <button
              key={section.id}
              className={`section-card ${currentSection === section.id ? 'active' : ''}`}
              onClick={() => onSectionChange(section.id)}
              style={{ '--section-color': section.color }}
            >
              <div className="section-icon">{section.icon}</div>
              <div className="section-name">{section.name}</div>
              {currentSection === section.id && (
                <div className="active-indicator">
                  <span className="checkmark">✓</span>
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="dashboard-info">
          <div className="info-card">
            <span className="info-icon">📅</span>
            <div className="info-content">
              <div className="info-label">Schedule</div>
              <div className="info-value">Mon - Fri</div>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon">⏰</span>
            <div className="info-content">
              <div className="info-label">Timings</div>
              <div className="info-value">9 AM - 4 PM</div>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon">📚</span>
            <div className="info-content">
              <div className="info-label">Periods</div>
              <div className="info-value">6 Per Day</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
