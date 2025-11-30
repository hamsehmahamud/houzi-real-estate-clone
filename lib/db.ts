import { User } from '../types';

// Extended User type to store password internally
interface UserRecord extends User {
  password?: string;
}

const DB_KEY = 'mareeye_users_db';
const SESSION_KEY = 'mareeye_session';

export const db = {
  // Get all registered users
  getUsers: (): UserRecord[] => {
    try {
      const users = localStorage.getItem(DB_KEY);
      return users ? JSON.parse(users) : [];
    } catch (e) {
      return [];
    }
  },

  // Register a new user
  createUser: (user: User, password: string): { success: boolean; message?: string; user?: User } => {
    const users = db.getUsers();
    
    // Check if email or phone already exists
    if (users.find(u => u.email === user.email)) {
      return { success: false, message: 'A user with this email already exists.' };
    }
    if (users.find(u => u.phone === user.phone)) {
      return { success: false, message: 'A user with this phone number already exists.' };
    }
    
    // Create and save user
    const newUser: UserRecord = { ...user, password };
    users.push(newUser);
    localStorage.setItem(DB_KEY, JSON.stringify(users));
    
    // Auto login after creation
    db.setSession(user);
    return { success: true, user };
  },

  // Login existing user
  loginUser: (identifier: string, password: string): { success: boolean; message?: string; user?: User } => {
    const users = db.getUsers();
    
    // Find user by email OR phone
    const user = users.find(u => 
      (u.email === identifier || u.phone === identifier) && u.password === password
    );

    if (user) {
      // Remove password before returning/saving session
      const { password: _, ...safeUser } = user;
      db.setSession(safeUser);
      return { success: true, user: safeUser };
    }

    return { success: false, message: 'Invalid email/phone or password.' };
  },

  // Session Management
  setSession: (user: User) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  },

  getCurrentSession: (): User | null => {
    try {
      const session = localStorage.getItem(SESSION_KEY);
      return session ? JSON.parse(session) : null;
    } catch (e) {
      return null;
    }
  },

  logout: () => {
    localStorage.removeItem(SESSION_KEY);
  }
};