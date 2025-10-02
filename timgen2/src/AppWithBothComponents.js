import React from 'react';
import TimetableGrid from './components/TimetableGrid';
import SubjectCard from './components/SubjectCard';
import './App.css';

function App() {
  // Sample timetable data for TimetableGrid
  const sampleTimetableData = {
    Monday: {
      '09:00': {
        subject: 'Mathematics',
        teacher: 'Dr. Smith',
        room: 'A101',
        type: 'Lecture'
      },
      '10:00': {
        subject: 'Physics',
        teacher: 'Prof. Johnson',
        room: 'B205',
        type: 'Lecture'
      },
      '11:00': {
        subject: 'Computer Science',
        teacher: 'Dr. Williams',
        room: 'C301',
        type: 'Lab'
      },
      '14:00': {
        subject: 'Chemistry',
        teacher: 'Dr. Brown',
        room: 'D102',
        type: 'Lab'
      }
    },
    Tuesday: {
      '09:00': {
        subject: 'English Literature',
        teacher: 'Ms. Davis',
        room: 'A203',
        type: 'Lecture'
      },
      '10:00': {
        subject: 'Mathematics',
        teacher: 'Dr. Smith',
        room: 'A101',
        type: 'Tutorial'
      },
      '13:00': {
        subject: 'Physics Lab',
        teacher: 'Prof. Johnson',
        room: 'B301',
        type: 'Lab'
      },
      '15:00': {
        subject: 'Data Structures',
        teacher: 'Dr. Williams',
        room: 'C401',
        type: 'Lecture'
      }
    },
    Wednesday: {
      '09:00': {
        subject: 'Database Systems',
        teacher: 'Prof. Garcia',
        room: 'C201',
        type: 'Lecture'
      },
      '11:00': {
        subject: 'Chemistry',
        teacher: 'Dr. Brown',
        room: 'D102',
        type: 'Lecture'
      },
      '14:00': {
        subject: 'Web Development',
        teacher: 'Ms. Martinez',
        room: 'C501',
        type: 'Lab'
      }
    },
    Thursday: {
      '09:00': {
        subject: 'Mathematics',
        teacher: 'Dr. Smith',
        room: 'A101',
        type: 'Lecture'
      },
      '10:00': {
        subject: 'Operating Systems',
        teacher: 'Dr. Taylor',
        room: 'C302',
        type: 'Lecture'
      },
      '13:00': {
        subject: 'English Literature',
        teacher: 'Ms. Davis',
        room: 'A203',
        type: 'Tutorial'
      },
      '15:00': {
        subject: 'Physics',
        teacher: 'Prof. Johnson',
        room: 'B205',
        type: 'Tutorial'
      }
    },
    Friday: {
      '09:00': {
        subject: 'Computer Networks',
        teacher: 'Dr. Anderson',
        room: 'C403',
        type: 'Lecture'
      },
      '11:00': {
        subject: 'Database Lab',
        teacher: 'Prof. Garcia',
        room: 'C202',
        type: 'Lab'
      },
      '14:00': {
        subject: 'Project Work',
        teacher: 'Multiple Faculty',
        room: 'Workshop',
        type: 'Lab'
      }
    },
    Saturday: {
      '09:00': {
        subject: 'Seminar',
        teacher: 'Guest Speaker',
        room: 'Auditorium',
        type: 'Lecture'
      },
      '11:00': {
        subject: 'Sports',
        teacher: 'Coach Wilson',
        room: 'Sports Complex',
        type: 'Tutorial'
      }
    }
  };

  // Sample featured classes for SubjectCard display
  const featuredClasses = [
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
      timeSlot: '03:00 PM - 04:00 PM',
      type: 'Tutorial'
    }
  ];

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎓 timGen v2 - Timetable Generator</h1>
        <p>Professional Timetable Management System</p>
      </header>

      <main className="app-main">
        {/* Section 1: Featured Classes using SubjectCard */}
        <section className="featured-section">
          <h2 className="section-heading">📌 Today's Featured Classes</h2>
          <div className="subject-cards-container">
            {featuredClasses.map((classData, index) => (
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

        {/* Section 2: Full Weekly Timetable */}
        <section className="timetable-section">
          <h2 className="section-heading">📅 Weekly Schedule</h2>
          <TimetableGrid 
            tableData={sampleTimetableData}
            startTime="09:00"
            endTime="17:00"
            slotDuration={60}
          />
        </section>
      </main>

      <footer className="app-footer">
        <p>© 2025 timGen v2 - Timetable Generating Application</p>
      </footer>
    </div>
  );
}

export default App;
