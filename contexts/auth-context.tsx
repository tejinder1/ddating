"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { 
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from '@/lib/firebase'

// Admin emails - add your admin email here
const ADMIN_EMAILS = [
  'admin@ddating.com',
  'admin@profilematcher.com',
  // Add more admin emails as needed
]

interface UserProfile {
  name: string
  age: number
  gender: string
  location: string
  country: string
  bio: string
  interests: string[]
  profession: string
  education: string
  height: number
  religion: string
  diet: string
  ethnicity: string
  image: string
  images: string[]
  email: string
  isAdmin?: boolean
}

interface AuthContextType {
  user: User | null
  userProfile: UserProfile | null
  isLoading: boolean
  isAdmin: boolean
  signUp: (email: string, password: string, name: string) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  updateUserProfile: (profile: Partial<UserProfile>) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user)
      
      // Check if user is admin
      const adminStatus = user ? ADMIN_EMAILS.includes(user.email || '') : false
      setIsAdmin(adminStatus)
      
      if (user) {
        // Fetch user profile from Firestore
        try {
          const profileDoc = await getDoc(doc(db, 'users', user.uid))
          if (profileDoc.exists()) {
            setUserProfile(profileDoc.data() as UserProfile)
          }
        } catch (error) {
          console.error('Error fetching user profile:', error)
        }
      } else {
        setUserProfile(null)
      }
      
      setIsLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const signUp = async (email: string, password: string, name: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    
    // Update display name
    await updateProfile(userCredential.user, { displayName: name })
    
    // Create initial user profile in Firestore
    const initialProfile: UserProfile = {
      name,
      age: 25,
      gender: '',
      location: '',
      country: '',
      bio: '',
      interests: [],
      profession: '',
      education: '',
      height: 170,
      religion: '',
      diet: '',
      ethnicity: '',
      image: '/placeholder-user.jpg',
      images: [],
      email,
    }
    
    // Save to users collection
    await setDoc(doc(db, 'users', userCredential.user.uid), {
      ...initialProfile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    
    // Also save to profiles collection (so other users can discover them)
    await setDoc(doc(db, 'profiles', userCredential.user.uid), {
      ...initialProfile,
      id: userCredential.user.uid,
      isRealUser: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    
    setUserProfile(initialProfile)
  }

  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password)
  }

  const signOut = async () => {
    await firebaseSignOut(auth)
    setUserProfile(null)
    setIsAdmin(false)
  }

  const updateUserProfile = async (profileData: Partial<UserProfile>) => {
    if (!user) throw new Error('No user logged in')
    
    const updatedProfile = { ...userProfile, ...profileData } as UserProfile
    
    // Save to users collection (for user account data)
    await setDoc(doc(db, 'users', user.uid), {
      ...updatedProfile,
      updatedAt: serverTimestamp(),
    }, { merge: true })
    
    // Also save to profiles collection (so other users can discover them)
    // Only if they have filled out basic info (name, age, gender)
    if (updatedProfile.name && updatedProfile.age && updatedProfile.gender) {
      await setDoc(doc(db, 'profiles', user.uid), {
        ...updatedProfile,
        id: user.uid,
        isRealUser: true, // Flag to identify real users vs demo profiles
        updatedAt: serverTimestamp(),
      }, { merge: true })
    }
    
    setUserProfile(updatedProfile)
  }

  return (
    <AuthContext.Provider value={{
      user,
      userProfile,
      isLoading,
      isAdmin,
      signUp,
      signIn,
      signOut,
      updateUserProfile,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
