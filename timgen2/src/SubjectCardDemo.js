import React from 'react';
import SubjectCard from './components/SubjectCard';
import './SubjectCardDemo.css';

function SubjectCardDemo() {
  // Sample data for different class types
  const sampleClasses = [
    {
      subject: 'Advanced Mathematics',
      faculty: 'Dr. Smith',
      room: 'A101',
      timeSlot: '09:00 AM - 10:00 AM',
      type: 'Lecture'
    },
    {
      subject: 'Computer Science Lab',
      faculty: 'Dr. Williams',
      room: 'C301',
      timeSlot: '11:00 AM - 12:00 PM',
      type: 'Lab'
    },
    {
      subject: 'Physics Tutorial',
      faculty: 'Prof. Johnson',
      room: 'B205',
      timeSlot: '02:00 PM - 03:00 PM',
      type: 'Tutorial'
    },
    {
      subject: 'Chemistry Practical',
      faculty: 'Dr. Brown',
      room: 'D102',
      timeSlot: '03:00 PM - 04:00 PM',
      type: 'Lab'
    },
    {
      subject: 'Database Systems',
      faculty: 'Prof. Garcia',
      room: 'C201',
      timeSlot: '10:00 AM - 11:00 AM',
      type: 'Lecture'
    },
    {
      subject: 'Web Development Workshop',
      faculty: 'Ms. Martinez',
      room: 'C501',
      timeSlot: '01:00 PM - 02:00 PM',
      type: 'Tutorial'
    }
  ];

  return (
    <div className="demo-container">
      <header className="demo-header">
        <h1>📚 SubjectCard Component Demo</h1>
        <p>Color-coded cards for displaying class information</p>
      </header>

      <main className="demo-main">
        <section className="demo-section">
          <h2 className="section-title">All Class Types</h2>
          <div className="cards-grid">
            {sampleClasses.map((classData, index) => (
              <SubjectCard
                key={index}
                subject={classData.subject}
                faculty={classData.faculty}
                room={classData.room}
                timeSlot={classData.timeSlot}
                type={classData.type}
              />
            ))}
          </div>
        </section>

        <section className="demo-section">
          <h2 className="section-title">Color Legend</h2>
          <div className="legend-container">
            <div className="legend-item">
              <div className="legend-color lecture-color"></div>
              <span>Lecture (Blue) - Theory classes and presentations</span>
            </div>
            <div className="legend-item">
              <div className="legend-color lab-color"></div>
              <span>Lab (Green) - Practical and hands-on sessions</span>
            </div>
            <div className="legend-item">
              <div className="legend-color tutorial-color"></div>
              <span>Tutorial (Orange) - Problem solving and discussions</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default SubjectCardDemo;
