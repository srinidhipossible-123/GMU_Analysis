import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import './config/db.js';
import User from './models/User.js';

dotenv.config();

const DEMO_USERS = [
  {
    name: 'Vice Chancellor',
    email: 'vc@gmu.edu',
    password: 'VC@2026!',
    role: 'vc',
    school: null,
    department: null,
    classCode: null,
  },
  {
    name: 'Pro Vice Chancellor',
    email: 'provc@gmu.edu',
    password: 'ProVC@2026!',
    role: 'provc',
    school: null,
    department: null,
    classCode: null,
  },
  {
    name: 'Dean - School of Engineering',
    email: 'dean.engg@gmu.edu',
    password: 'Dean@ENGG2026',
    role: 'dean',
    school: 'Engineering',
    department: null,
    classCode: null,
  },
  {
    name: 'Director - School of Engineering',
    email: 'director.engg@gmu.edu',
    password: 'Director@ENGG2026',
    role: 'director',
    school: 'Engineering',
    department: null,
    classCode: null,
  },
  {
    name: 'HOD - Computer Science',
    email: 'hod.cse@gmu.edu',
    password: 'HOD@CSE2026',
    role: 'hod',
    school: 'Engineering',
    department: 'CSE',
    classCode: null,
  },
  {
    name: 'HOD - Data Science',
    email: 'hod.ds@gmu.edu',
    password: 'HOD@DS2026',
    role: 'hod',
    school: 'Engineering',
    department: 'Data Science',
    classCode: null,
  },
  {
    name: 'Class Teacher - DS 5th Sem A',
    email: 'faculty.ds@gmu.edu',
    password: 'Faculty@DS2026',
    role: 'faculty',
    school: 'Engineering',
    department: 'Data Science',
    classCode: 'DS-5th-Sem-A',
  },
];

const seed = async () => {
  try {
    for (const demo of DEMO_USERS) {
      const passwordHash = await bcrypt.hash(demo.password, 10);

      await User.findOneAndUpdate(
        { email: demo.email.toLowerCase() },
        {
          name: demo.name,
          email: demo.email.toLowerCase(),
          passwordHash,
          role: demo.role,
          school: demo.school,
          department: demo.department,
          classCode: demo.classCode,
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }

    console.log('Demo users seeded successfully');
  } catch (err) {
    console.error('Error seeding demo users:', err);
  } finally {
    process.exit(0);
  }
};

seed();

