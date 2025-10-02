# Complete Guide: Using Multiple Components in App.js

## 📖 **Overview**

This guide explains how to import and use both **TimetableGrid** and **SubjectCard** components in your App.js file. I'll explain every line of code in beginner-friendly terms.

---

## 🔍 **Section-by-Section Breakdown**

### **1. Import Statements (Lines 1-4)**

```javascript
import React from 'react';
import TimetableGrid from './components/TimetableGrid';
import SubjectCard from './components/SubjectCard';
import './App.css';
```

#### **What Each Import Does:**

**Line 1: React Library**
```javascript
import React from 'react';
```
- **Purpose:** Imports the core React library
- **Why needed:** All React components need this
- **Think of it as:** The foundation/engine for building React apps

---

**Line 2: TimetableGrid Component**
```javascript
import TimetableGrid from './components/TimetableGrid';
```
- **What:** Imports the TimetableGrid component
- **Path breakdown:**
  ```
  ./ = Current directory (src/)
  components/ = The components folder
  TimetableGrid = The component file (TimetableGrid.js)
  ```
- **File path:** `src/components/TimetableGrid.js`
- **What happens:**
  ```
  TimetableGrid.js has: export default TimetableGrid
                              ↓
  We import it here with:    import TimetableGrid from '...'
                              ↓
  Now we can use:            <TimetableGrid />
  ```

---

**Line 3: SubjectCard Component**
```javascript
import SubjectCard from './components/SubjectCard';
```
- **What:** Imports the SubjectCard component
- **Same concept** as TimetableGrid import
- **File path:** `src/components/SubjectCard.js`
- **Now available:** Can use `<SubjectCard />` in JSX

---

**Line 4: CSS Styles**
```javascript
import './App.css';
```
- **What:** Imports styling for App component
- **No variable name:** CSS is applied automatically when imported
- **Contains:** Styles for header, footer, sections, etc.

---

### **2. Component Function Declaration**

```javascript
function App() {
```

**What this is:**
- A **function component** - the main component of your app
- Everything inside this function is the "logic" and "UI" of your app
- **Returns JSX** that React converts to HTML

---

### **3. Data for TimetableGrid (Lines 7-136)**

```javascript
const sampleTimetableData = {
  Monday: {
    '09:00': {
      subject: 'Mathematics',
      teacher: 'Dr. Smith',
      room: 'A101',
      type: 'Lecture'
    },
    // ... more times
  },
  // ... more days
};
```

#### **Data Structure Explained:**

**Level 1: Days**
```javascript
{
  Monday: { ... },
  Tuesday: { ... },
  Wednesday: { ... }
}
```
- Top level has day names as keys
- Each day contains time slots

**Level 2: Time Slots**
```javascript
Monday: {
  '09:00': { ... },
  '10:00': { ... },
  '14:00': { ... }
}
```
- Each day has times as keys (in quotes because they contain `:`)
- Each time contains class information

**Level 3: Class Details**
```javascript
'09:00': {
  subject: 'Mathematics',    // What class
  teacher: 'Dr. Smith',      // Who teaches it
  room: 'A101',              // Where it happens
  type: 'Lecture'            // What kind (Lecture/Lab/Tutorial)
}
```

**How to access this data:**
```javascript
// Get Monday's 9 AM class
sampleTimetableData.Monday['09:00']
// Returns: { subject: 'Mathematics', teacher: 'Dr. Smith', ... }

// Get just the subject
sampleTimetableData.Monday['09:00'].subject
// Returns: 'Mathematics'
```

---

### **4. Data for SubjectCards (Lines 138-165)**

```javascript
const featuredClasses = [
  {
    subject: 'Advanced Mathematics',
    faculty: 'Dr. Smith',
    room: 'A101',
    timeSlot: '09:00 AM - 10:00 AM',
    type: 'Lecture'
  },
  // ... more classes
];
```

#### **Different Data Structure:**

**Array of Objects:**
```javascript
[
  { subject: '...', faculty: '...', ... },  // Index 0
  { subject: '...', faculty: '...', ... },  // Index 1
  { subject: '...', faculty: '...', ... }   // Index 2
]
```

**Why an array?**
- Easier to loop through with `.map()`
- Each object represents one card to display
- Order matters (displays in this order)

**Accessing data:**
```javascript
featuredClasses[0]           // First class
featuredClasses[0].subject   // 'Advanced Mathematics'
featuredClasses.length       // 3 (number of classes)
```

---

### **5. Return Statement - The UI**

```javascript
return (
  <div className="App">
    {/* ... everything else ... */}
  </div>
);
```

**What `return` does:**
- Returns JSX (looks like HTML)
- React converts this to actual DOM elements
- Everything inside parentheses becomes your webpage

---

### **6. Header Section**

```javascript
<header className="app-header">
  <h1>🎓 timGen v2 - Timetable Generator</h1>
  <p>Professional Timetable Management System</p>
</header>
```

**Simple HTML:**
- `<header>`: Semantic HTML5 tag
- `<h1>`: Main heading with emoji
- `<p>`: Subtitle/description
- **Styled by:** `.app-header` class in App.css

---

### **7. Main Content Area**

```javascript
<main className="app-main">
```

**What this does:**
- `<main>`: Semantic tag for primary content
- Contains two sections:
  1. Featured classes (SubjectCards)
  2. Weekly schedule (TimetableGrid)

---

### **8. Section 1: Featured Classes with SubjectCard**

```javascript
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
```

#### **Breaking this down:**

**`<section>`**
- Groups related content
- `.featured-section` styles it

**`<h2 className="section-heading">`**
- Section title with emoji
- Styled in white with text shadow

**`<div className="subject-cards-container">`**
- Container for the cards
- Uses flexbox to arrange cards in a row

**The Magic: `.map()` Function**
```javascript
{featuredClasses.map((classData, index) => (
  <SubjectCard ... />
))}
```

**How `.map()` works:**

1. **Takes an array:** `featuredClasses` (3 classes)
2. **Loops through each item**
3. **For each item, returns a component**
4. **Result:** 3 SubjectCard components

**Step-by-step example:**
```javascript
// featuredClasses = [class1, class2, class3]

// Loop 1: classData = class1, index = 0
<SubjectCard
  key={0}
  subject="Advanced Mathematics"
  faculty="Dr. Smith"
  room="A101"
  timeSlot="09:00 AM - 10:00 AM"
  type="Lecture"
/>

// Loop 2: classData = class2, index = 1
<SubjectCard
  key={1}
  subject="Computer Science Lab"
  faculty="Dr. Williams"
  room="C301"
  timeSlot="11:00 AM - 12:00 PM"
  type="Lab"
/>

// Loop 3: classData = class3, index = 2
<SubjectCard
  key={2}
  subject="Physics Tutorial"
  faculty="Prof. Johnson"
  room="B205"
  timeSlot="03:00 PM - 04:00 PM"
  type="Tutorial"
/>
```

**Parameters explained:**
- **`classData`**: Current item in the loop (one class object)
- **`index`**: Position in array (0, 1, 2)

**Props explained:**
- **`key={index}`**: 
  - Required by React for list items
  - Helps React track which items changed
  - Must be unique
  
- **`subject={classData.subject}`**:
  - Passes the subject name to SubjectCard
  - `classData.subject` extracts just the subject from the object
  
- **Other props**: Same pattern - extract data and pass it

**Visual representation:**
```
featuredClasses array
    ↓ .map() loops through
3 iterations
    ↓ each creates
<SubjectCard /> component
    ↓ with data from
that array item
    ↓ results in
3 cards displayed on screen
```

---

### **9. Section 2: Weekly Timetable with TimetableGrid**

```javascript
<section className="timetable-section">
  <h2 className="section-heading">📅 Weekly Schedule</h2>
  <TimetableGrid 
    tableData={sampleTimetableData}
    startTime="09:00"
    endTime="17:00"
    slotDuration={60}
  />
</section>
```

#### **Breaking this down:**

**`<section className="timetable-section">`**
- Groups the timetable content
- Styled separately from featured section

**`<h2>`**
- Section title with calendar emoji

**`<TimetableGrid ... />`**
- **Using the imported component!**
- **Self-closing tag:** No children, so `/>` at end

**Props explained:**

**`tableData={sampleTimetableData}`**
```javascript
tableData={sampleTimetableData}
│         │
│         └─ Value: The data object we created
└─ Prop name: What TimetableGrid expects
```
- **Curly braces `{}`**: Indicates JavaScript expression
- **Without braces:** Would be treated as string "sampleTimetableData"
- **Passes entire object** with all days and times

**`startTime="09:00"`**
```javascript
startTime="09:00"
│         │
│         └─ Value: String "09:00"
└─ Prop name
```
- **String value:** Can use quotes directly
- **Alternative:** `startTime={"09:00"}` (same result)
- Tells component when day starts

**`endTime="17:00"`**
- When the day ends (5:00 PM)
- Used to stop generating time slots

**`slotDuration={60}`**
```javascript
slotDuration={60}
│            │
│            └─ Value: Number 60
└─ Prop name
```
- **Number value:** Needs curly braces
- **Each slot is 60 minutes** (1 hour)
- Could change to 30 for half-hour slots

---

### **10. Footer Section**

```javascript
<footer className="app-footer">
  <p>© 2025 timGen v2 - Timetable Generating Application</p>
</footer>
```

**Simple footer:**
- Copyright notice
- Styled with white background and shadow

---

### **11. Export Statement**

```javascript
export default App;
```

**What this does:**
- Makes `App` component available to other files
- **`default`**: This is the main export
- **Used in `index.js`:**
  ```javascript
  import App from './App';
  root.render(<App />);
  ```

---

## 🎨 **Visual Component Hierarchy**

```
App
├── Header
│   ├── Title
│   └── Subtitle
│
├── Main
│   ├── Featured Section
│   │   ├── Section Heading
│   │   └── Subject Cards Container
│   │       ├── SubjectCard #1 (Math - Lecture)
│   │       ├── SubjectCard #2 (CS Lab - Lab)
│   │       └── SubjectCard #3 (Physics - Tutorial)
│   │
│   └── Timetable Section
│       ├── Section Heading
│       └── TimetableGrid
│           └── Full weekly schedule
│
└── Footer
    └── Copyright notice
```

---

## 🔄 **Data Flow Diagram**

### **For SubjectCard:**
```
App component
    ↓ creates
featuredClasses array [3 items]
    ↓ loops with .map()
For each item:
    ↓ extracts properties
{ subject: '...', faculty: '...', ... }
    ↓ passes as props
<SubjectCard subject="..." faculty="..." ... />
    ↓ receives in component
function SubjectCard({ subject, faculty, ... })
    ↓ displays
Card with that data
```

### **For TimetableGrid:**
```
App component
    ↓ creates
sampleTimetableData object
    ↓ passes entire object
<TimetableGrid tableData={sampleTimetableData} ... />
    ↓ receives in component
function TimetableGrid({ tableData, ... })
    ↓ processes
Loops through days and times
    ↓ displays
Full weekly table
```

---

## 🎯 **Key Differences Between Components**

| Aspect | SubjectCard | TimetableGrid |
|--------|-------------|---------------|
| **Purpose** | Display single class | Display full schedule |
| **Data type** | Single object | Nested object (days → times → classes) |
| **Usage** | Multiple cards (with .map()) | One grid |
| **Props** | subject, faculty, room, timeSlot, type | tableData, startTime, endTime, slotDuration |
| **Display** | Card format | Table format |

---

## 💡 **How to Switch Between Versions**

### **Your Current App.js (Only TimetableGrid):**
- Located at: `src/App.js`
- Shows: Only the weekly timetable

### **New Version (Both Components):**
- Located at: `src/AppWithBothComponents.js`
- Shows: Featured cards + weekly timetable

### **To use the new version:**

**Option 1: Rename the file**
```bash
# In PowerShell
cd "d:\major project\timGen\trail2\timgen2\src"
mv App.js AppOld.js
mv AppWithBothComponents.js App.js
```

**Option 2: Copy the code**
- Open `AppWithBothComponents.js`
- Copy all content
- Paste into `App.js` (replace everything)

---

## 🚀 **To Run and See Your Components:**

1. **Make sure you're in the project folder:**
   ```bash
   cd "d:\major project\timGen\trail2\timgen2"
   ```

2. **Install dependencies (if not done):**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **View in browser:**
   - Opens automatically at `http://localhost:3000`
   - You'll see:
     - Header with title
     - 3 featured class cards (colorful)
     - Full weekly timetable below
     - Footer

---

## 🎓 **Summary of Key Concepts**

### **1. Imports**
```javascript
import ComponentName from './path/to/component';
```
- Brings components into your file
- Path is relative to current file

### **2. Props**
```javascript
<Component propName={value} />
```
- Data passed to components
- Curly braces for JavaScript values
- Quotes for strings (optional braces)

### **3. .map() for Lists**
```javascript
{array.map(item => <Component key={item.id} data={item} />)}
```
- Creates multiple components from array
- Key prop required for React
- Returns one component per array item

### **4. Data Structures**
- **Object:** `{ key: value }` - For single items or nested data
- **Array:** `[item1, item2, item3]` - For lists to loop through

### **5. Component Composition**
```javascript
<ParentComponent>
  <ChildComponent1 />
  <ChildComponent2 />
</ParentComponent>
```
- Build UIs by combining components
- Reusable, modular, maintainable

---

## ❓ **Common Questions**

**Q: Why curly braces `{}` for some props and quotes for others?**
```javascript
subject="Math"        // String literal
subject={"Math"}      // Also string (same result)
slotDuration={60}     // Number (requires braces)
tableData={myData}    // Variable (requires braces)
```

**Q: What's the difference between `import` and `export`?**
- **`export`**: Makes component available to other files
- **`import`**: Brings in components from other files

**Q: Why do we need `key` in lists?**
- Helps React identify which items changed
- Improves performance
- Must be unique among siblings

**Q: Can I use different prop names?**
- Yes, but they must match what the component expects
- TimetableGrid expects `tableData`, not `data`
- Check component definition to see expected props

---

## 🎉 **You Now Know:**

✅ How to import multiple components  
✅ How to pass props to components  
✅ How to use `.map()` to create lists  
✅ How to structure data for different components  
✅ How component composition works  
✅ How data flows from parent to child  

**Next steps:** Try modifying the data and see the components update!
