
import { 
  initializeApp 
} from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { GeneratedPost, UserProfile } from '../types';

// Placeholder config - User should replace this with their actual Firebase config
// If empty, the service will gracefully fallback to localStorage to maintain functionality
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "brandflow-ai.firebaseapp.com",
  projectId: "brandflow-ai",
  storageBucket: "brandflow-ai.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};

// Initialize Firebase only if config is provided and looks valid
let firebaseApp;
let firebaseAuth: any;

try {
  if (firebaseConfig.apiKey !== "AIzaSy...") {
    firebaseApp = initializeApp(firebaseConfig);
    firebaseAuth = getAuth(firebaseApp);
  }
} catch (e) {
  console.warn("Firebase initialization failed. Falling back to simulated mode.", e);
}

const STORAGE_KEY_POSTS = 'brandflow_posts';
const STORAGE_KEY_USER = 'brandflow_user';

export const auth = {
  signInWithGoogle: async (): Promise<UserProfile> => {
    if (firebaseAuth) {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(firebaseAuth, provider);
      const user = result.user;
      const profile: UserProfile = {
        uid: user.uid,
        name: user.displayName || 'Anonymous User',
        email: user.email || '',
        photoURL: user.photoURL || 'https://picsum.photos/id/64/100/100',
        industry: 'Professional Services',
        clonedTone: 'Direct and professional.'
      };
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(profile));
      return profile;
    } else {
      // Robust Mock Fallback if no Firebase Config
      const mockUser: UserProfile = {
        uid: 'dev_user_123',
        name: 'Demo Executive',
        email: 'demo@brandflow.ai',
        photoURL: 'https://picsum.photos/id/64/100/100',
        industry: 'SaaS & AI',
        clonedTone: 'Direct, punchy, and optimistic.'
      };
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(mockUser));
      return mockUser;
    }
  },

  onAuthUpdate: (callback: (user: UserProfile | null) => void) => {
    if (firebaseAuth) {
      return onAuthStateChanged(firebaseAuth, (user: FirebaseUser | null) => {
        if (user) {
          const profile: UserProfile = {
            uid: user.uid,
            name: user.displayName || 'User',
            email: user.email || '',
            photoURL: user.photoURL || '',
            industry: 'Professional Services',
            clonedTone: 'Direct and professional.'
          };
          callback(profile);
        } else {
          callback(null);
        }
      });
    } else {
      const saved = localStorage.getItem(STORAGE_KEY_USER);
      callback(saved ? JSON.parse(saved) : null);
      return () => {}; // No-op unmount
    }
  },

  signOut: async () => {
    if (firebaseAuth) await firebaseAuth.signOut();
    localStorage.removeItem(STORAGE_KEY_USER);
  },

  getCurrentUser: (): UserProfile | null => {
    const saved = localStorage.getItem(STORAGE_KEY_USER);
    return saved ? JSON.parse(saved) : null;
  }
};

export const db = {
  savePost: async (post: GeneratedPost) => {
    const posts = db.getPosts();
    posts.unshift(post);
    localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(posts));
    return post;
  },
  getPosts: (): GeneratedPost[] => {
    const saved = localStorage.getItem(STORAGE_KEY_POSTS);
    return saved ? JSON.parse(saved) : [];
  },
  updatePostStatus: async (postId: string, status: 'published' | 'scheduled', scheduledAt?: number) => {
    const posts = db.getPosts();
    const index = posts.findIndex(p => p.id === postId);
    if (index !== -1) {
      posts[index].status = status;
      if (scheduledAt) posts[index].scheduledAt = scheduledAt;
      localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(posts));
    }
  },
  deletePost: async (postId: string) => {
    const posts = db.getPosts().filter(p => p.id !== postId);
    localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(posts));
  }
};
