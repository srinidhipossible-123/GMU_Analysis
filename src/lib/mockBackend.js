// Mock Backend Service to simulate database and authentication

// Mock Users aligned with role hierarchy
const USERS = [
  {
    id: 'vc-001',
    email: 'vc@gmu.edu',
    password: 'VC@2026!',
    name: 'Vice Chancellor',
    role: 'vc',
    avatar: 'https://ui-avatars.com/api/?name=VC&background=0D8ABC&color=fff',
    scope: 'ALL_SCHOOLS'
  },
  {
    id: 'provc-001',
    email: 'provc@gmu.edu',
    password: 'ProVC@2026!',
    name: 'Pro Vice Chancellor',
    role: 'provc',
    avatar: 'https://ui-avatars.com/api/?name=ProVC&background=0D8ABC&color=fff',
    scope: 'ALL_SCHOOLS'
  },
  {
    id: 'dean-engg-001',
    email: 'dean.engg@gmu.edu',
    password: 'Dean@ENGG2026',
    name: 'Dean - School of Engineering',
    role: 'dean',
    avatar: 'https://ui-avatars.com/api/?name=Dean+ENGG&background=4B0082&color=fff',
    school: 'Engineering'
  },
  {
    id: 'director-engg-001',
    email: 'director.engg@gmu.edu',
    password: 'Director@ENGG2026',
    name: 'Director - School of Engineering',
    role: 'director',
    avatar: 'https://ui-avatars.com/api/?name=Director&background=4B0082&color=fff',
    school: 'Engineering'
  },
  {
    id: 'hod-cse-001',
    email: 'hod.cse@gmu.edu',
    password: 'HOD@CSE2026',
    name: 'HOD - Computer Science',
    role: 'hod',
    avatar: 'https://ui-avatars.com/api/?name=HOD+CSE&background=2D1B69&color=fff',
    school: 'Engineering',
    department: 'CSE'
  },
  {
    id: 'hod-ds-001',
    email: 'hod.ds@gmu.edu',
    password: 'HOD@DS2026',
    name: 'HOD - Data Science',
    role: 'hod',
    avatar: 'https://ui-avatars.com/api/?name=HOD+DS&background=00D4FF&color=000',
    school: 'Engineering',
    department: 'Data Science'
  },
  {
    id: 'faculty-ds-001',
    email: 'faculty.ds@gmu.edu',
    password: 'Faculty@DS2026',
    name: 'Class Teacher - DS 5th Sem A',
    role: 'faculty',
    avatar: 'https://ui-avatars.com/api/?name=Faculty+DS&background=FFD700&color=000',
    school: 'Engineering',
    department: 'Data Science',
    class: 'DS-5th-Sem-A'
  }
];

// Mock Data Store
class MockBackendService {
  constructor() {
    this.users = USERS;
    this.sessionKey = 'gmu_student_analysis_session';
  }

  // Auth Methods – normalize email (lowercase, trim) so demo credentials work regardless of case/whitespace
  async signIn({ email, password }) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const emailNorm = (email || '').trim().toLowerCase();
        const passwordNorm = (password || '').trim();
        const user = this.users.find(
          u => (u.email || '').toLowerCase() === emailNorm && (u.password || '') === passwordNorm
        );
        if (user) {
          // Create a session object (omitting password)
          const { password, ...userWithoutPassword } = user;
          const session = {
            user: userWithoutPassword,
            token: 'mock-jwt-token-' + Date.now(),
            expiresAt: Date.now() + 3600 * 1000 // 1 hour
          };
          this._saveSession(session);
          resolve({ data: { session, user: userWithoutPassword }, error: null });
        } else {
          resolve({ data: null, error: { message: 'Invalid credentials' } });
        }
      }, 800); // Simulate network delay
    });
  }

  async signOut() {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem(this.sessionKey);
        resolve({ error: null });
      }, 200);
    });
  }

  async getSession() {
    return new Promise((resolve) => {
      const sessionStr = localStorage.getItem(this.sessionKey);
      if (sessionStr) {
        const session = JSON.parse(sessionStr);
        // Simple expiry check
        if (session.expiresAt > Date.now()) {
          resolve({ data: { session }, error: null });
          return;
        }
      }
      resolve({ data: { session: null }, error: null });
    });
  }

  _saveSession(session) {
    localStorage.setItem(this.sessionKey, JSON.stringify(session));
  }

  // Data Methods (Placeholder for future data operations)
  async getUserProfile(userId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = this.users.find(u => u.id === userId);
        if (user) {
          const { password, ...profile } = user;
          resolve({ data: profile, error: null });
        } else {
          resolve({ data: null, error: { message: 'User not found' } });
        }
      }, 300);
    });
  }
}

export const mockBackend = new MockBackendService();
