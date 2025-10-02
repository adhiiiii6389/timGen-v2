// ============================================
// SEED SCRIPT - ADD SAMPLE TIMETABLE DATA
// ============================================
// This script adds sample timetable data to Firestore
// Run this AFTER you've added Firebase credentials to .env

// Load environment variables
require('dotenv').config();

// Import Firebase Admin
const { initializeFirebase, getFirestore } = require('./config/firebaseAdmin');

// ============================================
// SAMPLE TIMETABLE DATA
// ============================================
// This is the same data from your React app

const sampleData = [
  {
    section: 'sectionA',
    monday: {
      '09:00 AM': {
        subject: 'Data Structures',
        faculty: 'Dr. Rajesh Kumar',
        room: 'CS-301',
        type: 'Lecture'
      },
      '10:00 AM': {
        subject: 'Web Development',
        faculty: 'Prof. Anita Sharma',
        room: 'LAB-1',
        type: 'Lab'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Database Management',
        faculty: 'Dr. Priya Verma',
        room: 'CS-302',
        type: 'Lecture'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Computer Networks',
        faculty: 'Prof. Suresh Reddy',
        room: 'CS-303',
        type: 'Tutorial'
      },
      '03:00 PM': {
        subject: 'Operating Systems',
        faculty: 'Dr. Amit Patel',
        room: 'CS-304',
        type: 'Lecture'
      }
    },
    tuesday: {
      '09:00 AM': {
        subject: 'Object Oriented Programming',
        faculty: 'Prof. Kavita Singh',
        room: 'LAB-2',
        type: 'Lab'
      },
      '10:00 AM': {
        subject: 'Data Structures',
        faculty: 'Dr. Rajesh Kumar',
        room: 'CS-301',
        type: 'Tutorial'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Artificial Intelligence',
        faculty: 'Dr. Meera Joshi',
        room: 'CS-305',
        type: 'Lecture'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Python Programming',
        faculty: 'Prof. Rahul Sharma',
        room: 'LAB-3',
        type: 'Lab'
      },
      '03:00 PM': {
        subject: 'Web Development',
        faculty: 'Prof. Anita Sharma',
        room: 'CS-302',
        type: 'Lecture'
      }
    },
    wednesday: {
      '09:00 AM': {
        subject: 'Database Management',
        faculty: 'Dr. Priya Verma',
        room: 'LAB-1',
        type: 'Lab'
      },
      '10:00 AM': {
        subject: 'Computer Networks',
        faculty: 'Prof. Suresh Reddy',
        room: 'CS-303',
        type: 'Lecture'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Machine Learning',
        faculty: 'Dr. Vikram Malhotra',
        room: 'CS-306',
        type: 'Lecture'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Software Engineering',
        faculty: 'Prof. Deepa Rao',
        room: 'CS-307',
        type: 'Lecture'
      },
      '03:00 PM': {
        subject: 'Operating Systems',
        faculty: 'Dr. Amit Patel',
        room: 'LAB-2',
        type: 'Lab'
      }
    },
    thursday: {
      '09:00 AM': {
        subject: 'Artificial Intelligence',
        faculty: 'Dr. Meera Joshi',
        room: 'CS-305',
        type: 'Tutorial'
      },
      '10:00 AM': {
        subject: 'Python Programming',
        faculty: 'Prof. Rahul Sharma',
        room: 'CS-301',
        type: 'Lecture'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Data Structures',
        faculty: 'Dr. Rajesh Kumar',
        room: 'LAB-1',
        type: 'Lab'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Web Development',
        faculty: 'Prof. Anita Sharma',
        room: 'LAB-3',
        type: 'Lab'
      },
      '03:00 PM': {
        subject: 'Computer Networks',
        faculty: 'Prof. Suresh Reddy',
        room: 'CS-303',
        type: 'Tutorial'
      }
    },
    friday: {
      '09:00 AM': {
        subject: 'Machine Learning',
        faculty: 'Dr. Vikram Malhotra',
        room: 'LAB-2',
        type: 'Lab'
      },
      '10:00 AM': {
        subject: 'Software Engineering',
        faculty: 'Prof. Deepa Rao',
        room: 'CS-307',
        type: 'Tutorial'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Object Oriented Programming',
        faculty: 'Prof. Kavita Singh',
        room: 'CS-302',
        type: 'Lecture'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Database Management',
        faculty: 'Dr. Priya Verma',
        room: 'CS-302',
        type: 'Tutorial'
      },
      '03:00 PM': {
        subject: 'Operating Systems',
        faculty: 'Dr. Amit Patel',
        room: 'CS-304',
        type: 'Tutorial'
      }
    },
    createdAt: new Date().toISOString(),
    createdBy: 'seed-script',
    updatedAt: new Date().toISOString()
  },
  {
    section: 'sectionB',
    monday: {
      '09:00 AM': {
        subject: 'Python Programming',
        faculty: 'Prof. Rahul Sharma',
        room: 'CS-301',
        type: 'Lecture'
      },
      '10:00 AM': {
        subject: 'Database Management',
        faculty: 'Dr. Priya Verma',
        room: 'LAB-1',
        type: 'Lab'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Computer Networks',
        faculty: 'Prof. Suresh Reddy',
        room: 'CS-303',
        type: 'Lecture'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Web Development',
        faculty: 'Prof. Anita Sharma',
        room: 'LAB-2',
        type: 'Lab'
      },
      '03:00 PM': {
        subject: 'Data Structures',
        faculty: 'Dr. Rajesh Kumar',
        room: 'CS-301',
        type: 'Tutorial'
      }
    },
    tuesday: {
      '09:00 AM': {
        subject: 'Machine Learning',
        faculty: 'Dr. Vikram Malhotra',
        room: 'CS-306',
        type: 'Lecture'
      },
      '10:00 AM': {
        subject: 'Operating Systems',
        faculty: 'Dr. Amit Patel',
        room: 'LAB-2',
        type: 'Lab'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Artificial Intelligence',
        faculty: 'Dr. Meera Joshi',
        room: 'CS-305',
        type: 'Tutorial'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Software Engineering',
        faculty: 'Prof. Deepa Rao',
        room: 'CS-307',
        type: 'Lecture'
      },
      '03:00 PM': {
        subject: 'Object Oriented Programming',
        faculty: 'Prof. Kavita Singh',
        room: 'CS-302',
        type: 'Lecture'
      }
    },
    wednesday: {
      '09:00 AM': {
        subject: 'Data Structures',
        faculty: 'Dr. Rajesh Kumar',
        room: 'LAB-1',
        type: 'Lab'
      },
      '10:00 AM': {
        subject: 'Python Programming',
        faculty: 'Prof. Rahul Sharma',
        room: 'CS-301',
        type: 'Tutorial'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Web Development',
        faculty: 'Prof. Anita Sharma',
        room: 'CS-302',
        type: 'Lecture'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Database Management',
        faculty: 'Dr. Priya Verma',
        room: 'CS-302',
        type: 'Lecture'
      },
      '03:00 PM': {
        subject: 'Computer Networks',
        faculty: 'Prof. Suresh Reddy',
        room: 'LAB-3',
        type: 'Lab'
      }
    },
    thursday: {
      '09:00 AM': {
        subject: 'Software Engineering',
        faculty: 'Prof. Deepa Rao',
        room: 'CS-307',
        type: 'Tutorial'
      },
      '10:00 AM': {
        subject: 'Machine Learning',
        faculty: 'Dr. Vikram Malhotra',
        room: 'LAB-2',
        type: 'Lab'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Operating Systems',
        faculty: 'Dr. Amit Patel',
        room: 'CS-304',
        type: 'Lecture'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Artificial Intelligence',
        faculty: 'Dr. Meera Joshi',
        room: 'CS-305',
        type: 'Lecture'
      },
      '03:00 PM': {
        subject: 'Object Oriented Programming',
        faculty: 'Prof. Kavita Singh',
        room: 'LAB-1',
        type: 'Lab'
      }
    },
    friday: {
      '09:00 AM': {
        subject: 'Web Development',
        faculty: 'Prof. Anita Sharma',
        room: 'LAB-3',
        type: 'Lab'
      },
      '10:00 AM': {
        subject: 'Data Structures',
        faculty: 'Dr. Rajesh Kumar',
        room: 'CS-301',
        type: 'Lecture'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Python Programming',
        faculty: 'Prof. Rahul Sharma',
        room: 'CS-301',
        type: 'Lecture'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Database Management',
        faculty: 'Dr. Priya Verma',
        room: 'CS-302',
        type: 'Tutorial'
      },
      '03:00 PM': {
        subject: 'Computer Networks',
        faculty: 'Prof. Suresh Reddy',
        room: 'CS-303',
        type: 'Tutorial'
      }
    },
    createdAt: new Date().toISOString(),
    createdBy: 'seed-script',
    updatedAt: new Date().toISOString()
  },
  {
    section: 'sectionC',
    monday: {
      '09:00 AM': {
        subject: 'Artificial Intelligence',
        faculty: 'Dr. Meera Joshi',
        room: 'CS-305',
        type: 'Lecture'
      },
      '10:00 AM': {
        subject: 'Object Oriented Programming',
        faculty: 'Prof. Kavita Singh',
        room: 'LAB-2',
        type: 'Lab'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Software Engineering',
        faculty: 'Prof. Deepa Rao',
        room: 'CS-307',
        type: 'Lecture'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Machine Learning',
        faculty: 'Dr. Vikram Malhotra',
        room: 'CS-306',
        type: 'Tutorial'
      },
      '03:00 PM': {
        subject: 'Python Programming',
        faculty: 'Prof. Rahul Sharma',
        room: 'LAB-3',
        type: 'Lab'
      }
    },
    tuesday: {
      '09:00 AM': {
        subject: 'Database Management',
        faculty: 'Dr. Priya Verma',
        room: 'CS-302',
        type: 'Lecture'
      },
      '10:00 AM': {
        subject: 'Computer Networks',
        faculty: 'Prof. Suresh Reddy',
        room: 'LAB-3',
        type: 'Lab'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Data Structures',
        faculty: 'Dr. Rajesh Kumar',
        room: 'CS-301',
        type: 'Lecture'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Web Development',
        faculty: 'Prof. Anita Sharma',
        room: 'CS-302',
        type: 'Lecture'
      },
      '03:00 PM': {
        subject: 'Operating Systems',
        faculty: 'Dr. Amit Patel',
        room: 'LAB-1',
        type: 'Lab'
      }
    },
    wednesday: {
      '09:00 AM': {
        subject: 'Machine Learning',
        faculty: 'Dr. Vikram Malhotra',
        room: 'LAB-2',
        type: 'Lab'
      },
      '10:00 AM': {
        subject: 'Artificial Intelligence',
        faculty: 'Dr. Meera Joshi',
        room: 'CS-305',
        type: 'Tutorial'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Python Programming',
        faculty: 'Prof. Rahul Sharma',
        room: 'CS-301',
        type: 'Lecture'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Object Oriented Programming',
        faculty: 'Prof. Kavita Singh',
        room: 'CS-302',
        type: 'Tutorial'
      },
      '03:00 PM': {
        subject: 'Software Engineering',
        faculty: 'Prof. Deepa Rao',
        room: 'CS-307',
        type: 'Tutorial'
      }
    },
    thursday: {
      '09:00 AM': {
        subject: 'Web Development',
        faculty: 'Prof. Anita Sharma',
        room: 'LAB-1',
        type: 'Lab'
      },
      '10:00 AM': {
        subject: 'Data Structures',
        faculty: 'Dr. Rajesh Kumar',
        room: 'CS-301',
        type: 'Tutorial'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Database Management',
        faculty: 'Dr. Priya Verma',
        room: 'LAB-2',
        type: 'Lab'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Computer Networks',
        faculty: 'Prof. Suresh Reddy',
        room: 'CS-303',
        type: 'Lecture'
      },
      '03:00 PM': {
        subject: 'Operating Systems',
        faculty: 'Dr. Amit Patel',
        room: 'CS-304',
        type: 'Lecture'
      }
    },
    friday: {
      '09:00 AM': {
        subject: 'Software Engineering',
        faculty: 'Prof. Deepa Rao',
        room: 'CS-307',
        type: 'Lecture'
      },
      '10:00 AM': {
        subject: 'Machine Learning',
        faculty: 'Dr. Vikram Malhotra',
        room: 'CS-306',
        type: 'Lecture'
      },
      '11:00 AM': 'BREAK',
      '12:00 PM': {
        subject: 'Artificial Intelligence',
        faculty: 'Dr. Meera Joshi',
        room: 'LAB-1',
        type: 'Lab'
      },
      '01:00 PM': 'LUNCH',
      '02:00 PM': {
        subject: 'Python Programming',
        faculty: 'Prof. Rahul Sharma',
        room: 'CS-301',
        type: 'Tutorial'
      },
      '03:00 PM': {
        subject: 'Object Oriented Programming',
        faculty: 'Prof. Kavita Singh',
        room: 'CS-302',
        type: 'Lecture'
      }
    },
    createdAt: new Date().toISOString(),
    createdBy: 'seed-script',
    updatedAt: new Date().toISOString()
  }
];

// ============================================
// SEED FUNCTION
// ============================================
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seed...\n');

    // Initialize Firebase
    console.log('🔥 Initializing Firebase Admin SDK...');
    initializeFirebase();
    const db = getFirestore();

    console.log('✅ Firebase connected\n');

    // Add each timetable to Firestore
    console.log('📝 Adding timetable data...\n');
    
    for (const timetable of sampleData) {
      console.log(`   Adding ${timetable.section}...`);
      const docRef = await db.collection('timetables').add(timetable);
      console.log(`   ✅ ${timetable.section} added with ID: ${docRef.id}\n`);
    }

    console.log('🎉 SUCCESS! All timetables added to Firestore!\n');
    console.log('📊 Summary:');
    console.log(`   - Collection: timetables`);
    console.log(`   - Documents added: ${sampleData.length}`);
    console.log(`   - Sections: sectionA, sectionB, sectionC`);
    console.log(`   - Days per section: 5 (Monday-Friday)`);
    console.log(`   - Periods per day: 6`);
    console.log('\n💡 Next step: Test your API endpoints!');
    console.log('   GET http://localhost:5000/api/timetable\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    console.error('\n💡 Make sure you have:');
    console.error('   1. Added Firebase credentials to .env file');
    console.error('   2. Enabled Firestore in Firebase Console');
    console.error('   3. Service account has proper permissions\n');
    process.exit(1);
  }
};

// ============================================
// RUN THE SEED SCRIPT
// ============================================
console.log('\n' + '='.repeat(50));
console.log('🎓 TIMGEN TIMETABLE DATABASE SEED SCRIPT');
console.log('='.repeat(50) + '\n');

seedDatabase();
