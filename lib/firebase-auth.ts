import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth'
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from './firebase'

// Sign up with email and password
export async function signUp(
  email: string,
  password: string,
  profileData: {
    name: string
    age?: number
    gender?: string
    location?: string
    country?: string
  }
): Promise<User> {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password)
  const user = userCredential.user
  
  // Create user profile in Firestore
  await setDoc(doc(db, 'profiles', user.uid), {
    email,
    name: profileData.name,
    age: profileData.age || 25,
    gender: profileData.gender || 'Not specified',
    location: profileData.location || '',
    country: profileData.country || '',
    profession: '',
    education: '',
    height: 170,
    diet: 'Not specified',
    interests: [],
    bio: '',
    ethnicity: '',
    religion: 'Not specified',
    image: '/placeholder-user.jpg',
    images: ['/placeholder-user.jpg'],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  
  return user
}

// Sign in with email and password
export async function signIn(email: string, password: string): Promise<User> {
  const userCredential = await signInWithEmailAndPassword(auth, email, password)
  return userCredential.user
}

// Sign in with Google
export async function signInWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider()
  const userCredential = await signInWithPopup(auth, provider)
  const user = userCredential.user
  
  // Check if profile exists, if not create one
  const profileRef = doc(db, 'profiles', user.uid)
  const profileSnap = await getDoc(profileRef)
  
  if (!profileSnap.exists()) {
    await setDoc(profileRef, {
      email: user.email,
      name: user.displayName || 'New User',
      age: 25,
      gender: 'Not specified',
      location: '',
      country: '',
      profession: '',
      education: '',
      height: 170,
      diet: 'Not specified',
      interests: [],
      bio: '',
      ethnicity: '',
      religion: 'Not specified',
      image: user.photoURL || '/placeholder-user.jpg',
      images: [user.photoURL || '/placeholder-user.jpg'],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  }
  
  return user
}

// Sign out
export async function signOut(): Promise<void> {
  await firebaseSignOut(auth)
}

// Get current user
export function getCurrentUser(): User | null {
  return auth.currentUser
}

// Subscribe to auth state changes
export function onAuthChange(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback)
}

// Get user profile from Firestore
export async function getUserProfile(userId: string) {
  const profileRef = doc(db, 'profiles', userId)
  const profileSnap = await getDoc(profileRef)
  
  if (profileSnap.exists()) {
    return { id: profileSnap.id, ...profileSnap.data() }
  }
  return null
}
