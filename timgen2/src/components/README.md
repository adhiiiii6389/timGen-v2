# TimetableGrid Component

A professional, fully-featured React component for displaying weekly timetables with modern styling and interactive features.

## Features

✅ **Accepts table data as props** - Flexible data structure for easy integration
✅ **Weekly schedule display** - Shows days as columns and time slots as rows
✅ **Modern React Hooks** - Uses `useState` and `useEffect` for state management
✅ **Professional styling** - Gradient backgrounds, hover effects, and responsive design
✅ **Interactive UI** - Hover effects and visual feedback
✅ **Fully responsive** - Works on desktop, tablet, and mobile devices
✅ **Customizable** - Configurable start time, end time, and slot duration

## Installation

The component is already created in your project at:
```
src/components/TimetableGrid.js
src/components/TimetableGrid.css
```

## Usage

### Basic Usage

```jsx
import TimetableGrid from './components/TimetableGrid';

function App() {
  const timetableData = {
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
      }
    },
    Tuesday: {
      '09:00': {
        subject: 'Chemistry',
        teacher: 'Dr. Brown',
        room: 'D102',
        type: 'Lab'
      }
    }
    // ... more days
  };

  return (
    <TimetableGrid 
      tableData={timetableData}
      startTime="09:00"
      endTime="17:00"
      slotDuration={60}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `tableData` | Object | `null` | The timetable data structure (see Data Structure below) |
| `startTime` | String | `'09:00'` | Start time of the day in 24-hour format (HH:MM) |
| `endTime` | String | `'17:00'` | End time of the day in 24-hour format (HH:MM) |
| `slotDuration` | Number | `60` | Duration of each time slot in minutes |

## Data Structure

The `tableData` prop should follow this structure:

```javascript
{
  "DayName": {
    "TimeSlot": {
      subject: "Subject Name",      // Required
      teacher: "Teacher Name",      // Optional
      room: "Room Number",          // Optional
      type: "Lecture|Lab|Tutorial"  // Optional
    }
  }
}
```

### Example:

```javascript
const timetableData = {
  Monday: {
    '09:00': {
      subject: 'Mathematics',
      teacher: 'Dr. Smith',
      room: 'A101',
      type: 'Lecture'
    }
  },
  Tuesday: {
    '10:00': {
      subject: 'Physics Lab',
      teacher: 'Prof. Johnson',
      room: 'B301',
      type: 'Lab'
    }
  }
};
```

## Styling

The component comes with professional styling including:

- **Gradient backgrounds** - Modern purple/blue gradient theme
- **Hover effects** - Interactive cell highlighting
- **Responsive design** - Adapts to all screen sizes
- **Color-coded class types** - Different colors for Lecture, Lab, and Tutorial
- **Smooth transitions** - Professional animations and effects

### Customizing Colors

Edit `TimetableGrid.css` to customize colors:

```css
/* Main gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Class type colors */
.class-type.lecture { background: rgba(52, 152, 219, 0.3); }
.class-type.lab { background: rgba(46, 204, 113, 0.3); }
.class-type.tutorial { background: rgba(241, 196, 15, 0.3); }
```

## React Hooks Used

### useState
- `timetable` - Manages the current timetable data
- `hoveredCell` - Tracks which cell is being hovered for visual feedback

### useEffect
- Initializes or updates the timetable when `tableData` prop changes
- Creates empty timetable structure if no data is provided

## Features Breakdown

### 1. Days as Columns
The component displays weekdays (Monday-Saturday) as column headers for easy viewing.

### 2. Time Slots as Rows
Each row represents a time slot, with configurable duration.

### 3. Interactive Cells
- Hover over any cell to see highlight effect
- Empty cells show a dash (—)
- Filled cells display subject, teacher, room, and class type

### 4. Responsive Legend
A legend at the bottom shows the meaning of filled vs empty slots.

### 5. Professional Header
Displays title and key statistics (number of slots and days).

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## To Run the Application

1. Make sure you're in the project directory:
   ```bash
   cd timgen2
   ```

2. Install dependencies (if not already done):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser to `http://localhost:3000`

## Future Enhancements

Potential features to add:
- [ ] Click to edit cells
- [ ] Drag and drop functionality
- [ ] Export to PDF
- [ ] Print view
- [ ] Dark mode
- [ ] Multiple timetable views (daily, weekly, monthly)
- [ ] Conflict detection highlighting
- [ ] Time slot filtering

## License

Part of timGen v2 - Timetable Generating Application

---

Created with ❤️ using React and modern CSS
