import React, { useState, useEffect } from 'react';
import './TimetableGrid.css';

const TimetableGrid = ({ tableData, startTime = '09:00', endTime = '17:00', slotDuration = 60 }) => {
  const [timetable, setTimetable] = useState([]);
  const [hoveredCell, setHoveredCell] = useState(null);

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Generate time slots based on start and end time
  const generateTimeSlots = () => {
    const slots = [];
    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);
    
    let currentHour = startHour;
    let currentMin = startMin;
    
    while (currentHour < endHour || (currentHour === endHour && currentMin < endMin)) {
      const timeString = `${String(currentHour).padStart(2, '0')}:${String(currentMin).padStart(2, '0')}`;
      slots.push(timeString);
      
      currentMin += slotDuration;
      if (currentMin >= 60) {
        currentHour += Math.floor(currentMin / 60);
        currentMin = currentMin % 60;
      }
    }
    
    return slots;
  };

  const timeSlots = generateTimeSlots();

  // Initialize timetable structure
  useEffect(() => {
    if (tableData) {
      setTimetable(tableData);
    } else {
      // Initialize empty timetable
      const emptyTable = {};
      daysOfWeek.forEach(day => {
        emptyTable[day] = {};
        timeSlots.forEach(slot => {
          emptyTable[day][slot] = null;
        });
      });
      setTimetable(emptyTable);
    }
  }, [tableData]);

  // Get cell data for a specific day and time
  const getCellData = (day, time) => {
    if (!timetable[day] || !timetable[day][time]) {
      return null;
    }
    return timetable[day][time];
  };

  // Format time for display (convert 24h to 12h format)
  const formatTime = (time) => {
    const [hour, minute] = time.split(':').map(Number);
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${String(minute).padStart(2, '0')} ${period}`;
  };

  return (
    <div className="timetable-container">
      <div className="timetable-header">
        <h2 className="timetable-title">Weekly Timetable</h2>
        <div className="timetable-info">
          <span className="info-badge">
            {timeSlots.length} slots per day
          </span>
          <span className="info-badge">
            {daysOfWeek.length} days
          </span>
        </div>
      </div>

      <div className="timetable-wrapper">
        <table className="timetable-grid">
          <thead>
            <tr>
              <th className="time-column-header">Time</th>
              {daysOfWeek.map(day => (
                <th key={day} className="day-header">
                  <div className="day-name">{day}</div>
                  <div className="day-short">{day.substring(0, 3)}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map((timeSlot, index) => (
              <tr key={timeSlot} className="time-row">
                <td className="time-cell">
                  <div className="time-display">
                    <span className="time-main">{formatTime(timeSlot)}</span>
                    <span className="time-duration">{slotDuration}min</span>
                  </div>
                </td>
                {daysOfWeek.map(day => {
                  const cellData = getCellData(day, timeSlot);
                  const cellKey = `${day}-${timeSlot}`;
                  const isHovered = hoveredCell === cellKey;

                  return (
                    <td
                      key={cellKey}
                      className={`schedule-cell ${cellData ? 'filled' : 'empty'} ${isHovered ? 'hovered' : ''}`}
                      onMouseEnter={() => setHoveredCell(cellKey)}
                      onMouseLeave={() => setHoveredCell(null)}
                    >
                      {cellData ? (
                        <div className="cell-content">
                          <div className="subject-name">{cellData.subject || 'N/A'}</div>
                          {cellData.teacher && (
                            <div className="teacher-name">{cellData.teacher}</div>
                          )}
                          {cellData.room && (
                            <div className="room-info">Room: {cellData.room}</div>
                          )}
                          {cellData.type && (
                            <span className={`class-type ${cellData.type.toLowerCase()}`}>
                              {cellData.type}
                            </span>
                          )}
                        </div>
                      ) : (
                        <div className="empty-slot">—</div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="timetable-legend">
        <div className="legend-item">
          <span className="legend-box filled"></span>
          <span className="legend-text">Scheduled</span>
        </div>
        <div className="legend-item">
          <span className="legend-box empty"></span>
          <span className="legend-text">Available</span>
        </div>
      </div>
    </div>
  );
};

export default TimetableGrid;
