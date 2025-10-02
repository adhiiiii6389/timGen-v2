import React, { useState } from 'react';
import TimetableGrid from './components/TimetableGrid';
import SubjectCard from './components/SubjectCard';
import Dashboard from './components/Dashboard';
import { timetableData, getTodayFeaturedClasses, getTodayName } from './data/timetableData';
import './App.css';

function App() {
  // State to track current section
  const [currentSection, setCurrentSection] = useState('sectionA');

  // Get today's featured classes for current section
  const todayFeaturedClasses = getTodayFeaturedClasses(currentSection);
  const todayName = getTodayName();

  // Get full timetable for current section
  const currentTimetableData = timetableData[currentSection];

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎓 timGen v2 - Timetable Generator</h1>
        <p>Professional Timetable Management System</p>
      </header>

      <main className="app-main">
        {/* Dashboard for Section Selection */}
        <Dashboard 
          currentSection={currentSection}
          onSectionChange={setCurrentSection}
        />

        {/* Section 1: Today's Featured Classes */}
        <section className="featured-section">
          <h2 className="section-heading">📌 {todayName}'s Classes</h2>
          <div className="subject-cards-container">
            {todayFeaturedClasses.length > 0 ? (
              todayFeaturedClasses.map((classData, index) => (
                <SubjectCard
                  key={index}
                  subject={classData.subject}
                  faculty={classData.faculty}
                  room={classData.room}
                  timeSlot={classData.timeSlot}
                  type={classData.type}
                />
              ))
            ) : (
              <div className="no-classes-message">
                <span className="no-classes-icon">🎉</span>
                <p>No classes today! Enjoy your weekend!</p>
              </div>
            )}
          </div>
        </section>
        
        {/* Section 2: Full Weekly Timetable */}
        <section className="timetable-section">
          <h2 className="section-heading">📅 Weekly Schedule</h2>
          <TimetableGrid 
            tableData={currentTimetableData}
            startTime="09:00"
            endTime="16:00"
            slotDuration={60}
          />
        </section>
      </main>

      <footer className="app-footer">
        <p>© 2025 timGen v2 - Timetable Generating Application</p>
        <p className="footer-section-info">Currently Viewing: {currentSection === 'sectionA' ? 'Section A' : currentSection === 'sectionB' ? 'Section B' : 'Section C'}</p>
      </footer>
    </div>
  );
}

export default App;
