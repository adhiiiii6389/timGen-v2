import React from 'react';
import './SubjectCard.css';

const SubjectCard = ({ subject, faculty, room, timeSlot, type }) => {
  // Determine the color class based on the type
  const getTypeClass = () => {
    switch (type?.toLowerCase()) {
      case 'lecture':
        return 'card-lecture';
      case 'lab':
        return 'card-lab';
      case 'tutorial':
        return 'card-tutorial';
      default:
        return 'card-default';
    }
  };

  // Get icon based on type
  const getTypeIcon = () => {
    switch (type?.toLowerCase()) {
      case 'lecture':
        return '📚';
      case 'lab':
        return '🔬';
      case 'tutorial':
        return '✏️';
      default:
        return '📖';
    }
  };

  return (
    <div className={`subject-card ${getTypeClass()}`}>
      {/* Card Header with Type Badge */}
      <div className="card-header">
        <span className="card-icon">{getTypeIcon()}</span>
        <span className="card-type-badge">{type || 'Class'}</span>
      </div>

      {/* Main Content */}
      <div className="card-body">
        <h3 className="card-subject">{subject || 'No Subject'}</h3>
        
        <div className="card-details">
          <div className="card-detail-item">
            <span className="detail-icon">👨‍🏫</span>
            <span className="detail-text">{faculty || 'N/A'}</span>
          </div>

          <div className="card-detail-item">
            <span className="detail-icon">🚪</span>
            <span className="detail-text">Room {room || 'N/A'}</span>
          </div>

          <div className="card-detail-item">
            <span className="detail-icon">⏰</span>
            <span className="detail-text">{timeSlot || 'N/A'}</span>
          </div>
        </div>
      </div>

      {/* Card Footer with decorative element */}
      <div className="card-footer">
        <div className="card-decoration"></div>
      </div>
    </div>
  );
};

export default SubjectCard;
